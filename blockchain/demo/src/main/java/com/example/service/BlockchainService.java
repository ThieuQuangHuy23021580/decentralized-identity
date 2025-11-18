package com.example.service;

import com.example.model.UserInfo;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.web3j.abi.TypeReference;
import org.web3j.abi.datatypes.Function;
import org.web3j.abi.datatypes.Type;
import org.web3j.abi.datatypes.Utf8String;
import org.web3j.abi.datatypes.Bool;
import org.web3j.abi.datatypes.generated.Uint256;
import org.web3j.crypto.Credentials;
import org.web3j.protocol.Web3j;
import org.web3j.protocol.core.DefaultBlockParameterName;
import org.web3j.protocol.core.methods.request.Transaction;
import org.web3j.protocol.core.methods.response.EthCall;
import org.web3j.protocol.core.methods.response.TransactionReceipt;
import org.web3j.protocol.http.HttpService;
import org.web3j.tx.RawTransactionManager;
import org.web3j.tx.gas.DefaultGasProvider;

import java.math.BigInteger;
import java.util.Arrays;
import java.util.List;

@Service
public class BlockchainService {
    private Web3j web3;
    private Credentials creds;
    private String contractAddress;

    public BlockchainService(
            @Value("${blockchain.infura.url}") String infuraUrl,
            @Value("${blockchain.private.key}") String privateKey,
            @Value("${blockchain.contract.address:}") String contractAddress) {
        
        this.web3 = Web3j.build(new HttpService(infuraUrl));
        this.creds = Credentials.create(privateKey);
        this.contractAddress = contractAddress;
    }

    public Web3j getWeb3() { return web3; }
    public Credentials getCreds() { return creds; }
    public String getContractAddress() { return contractAddress; }
    
    public void setContractAddress(String address) { this.contractAddress = address; }

    /**
     * Gọi hàm view/pure của smart contract (không tốn gas)
     */
    private List<Type> callFunction(String functionName, List<Type> inputParameters, 
                                     List<TypeReference<?>> outputParameters) throws Exception {
        if (contractAddress == null || contractAddress.isEmpty()) {
            throw new IllegalStateException("Contract address not set");
        }

        Function function = new Function(
                functionName,
                inputParameters,
                outputParameters
        );

        String encodedFunction = org.web3j.abi.FunctionEncoder.encode(function);
        
        EthCall response = web3.ethCall(
                Transaction.createEthCallTransaction(null, contractAddress, encodedFunction),
                DefaultBlockParameterName.LATEST
        ).send();

        if (response.hasError()) {
            throw new RuntimeException("Function call failed: " + response.getError().getMessage());
        }

        return org.web3j.abi.FunctionReturnDecoder.decode(
                response.getValue(), function.getOutputParameters()
        );
    }

    /**
     * Kiểm tra người dùng có thể đăng nhập không
     */
    public boolean canLogin(String userAddress) throws Exception {
        List<Type> params = Arrays.asList(new org.web3j.abi.datatypes.Address(userAddress));
        List<TypeReference<?>> returnTypes = Arrays.asList(new TypeReference<Bool>() {});
        
        List<Type> result = callFunction("canLogin", params, returnTypes);
        return (Boolean) result.get(0).getValue();
    }

    /**
     * Lấy thông tin người dùng
     */
    public UserInfo getUser(String userAddress) throws Exception {
        List<Type> params = Arrays.asList(new org.web3j.abi.datatypes.Address(userAddress));
        List<TypeReference<?>> returnTypes = Arrays.asList(
                new TypeReference<Utf8String>() {},
                new TypeReference<Utf8String>() {},
                new TypeReference<Uint256>() {},
                new TypeReference<Bool>() {},
                new TypeReference<Bool>() {}
        );
        
        List<Type> result = callFunction("getUser", params, returnTypes);
        
        return new UserInfo(
                (String) result.get(0).getValue(),
                (String) result.get(1).getValue(),
                ((BigInteger) result.get(2).getValue()).longValue(),
                (Boolean) result.get(3).getValue(),
                (Boolean) result.get(4).getValue()
        );
    }

    /**
     * Kiểm tra quyền của người dùng
     */
    public boolean hasPermission(String userAddress, String permission) throws Exception {
        List<Type> params = Arrays.asList(
                new org.web3j.abi.datatypes.Address(userAddress),
                new Utf8String(permission)
        );
        List<TypeReference<?>> returnTypes = Arrays.asList(new TypeReference<Bool>() {});
        
        List<Type> result = callFunction("hasPermission", params, returnTypes);
        return (Boolean) result.get(0).getValue();
    }

    /**
     * Kiểm tra người dùng đã đăng ký chưa
     */
    public boolean isRegistered(String userAddress) throws Exception {
        try {
            getUser(userAddress);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Kiểm tra địa chỉ có phải admin không
     */
    public boolean isAdmin(String address) throws Exception {
        List<Type> params = Arrays.asList(new org.web3j.abi.datatypes.Address(address));
        List<TypeReference<?>> returnTypes = Arrays.asList(new TypeReference<Bool>() {});
        
        List<Type> result = callFunction("isAdmin", params, returnTypes);
        return (Boolean) result.get(0).getValue();
    }

    /**
     * Gửi transaction để thực hiện hàm của smart contract
     * Lưu ý: Người dùng cần ký transaction qua MetaMask trên frontend
     * Hàm này chỉ để test hoặc khi backend tự xử lý với private key
     */
    public String sendTransaction(String toAddress, String functionEncoded) throws Exception {
        RawTransactionManager transactionManager = 
                new RawTransactionManager(web3, creds, 1L); // Chain ID: 1 for mainnet, adjust as needed
        
        DefaultGasProvider gasProvider = new DefaultGasProvider();
        
        var transactionResponse = transactionManager.sendTransaction(
                gasProvider.getGasPrice(),
                gasProvider.getGasLimit(),
                toAddress,
                functionEncoded,
                BigInteger.ZERO
        );
        TransactionReceipt receipt = transactionResponse.getTransactionReceipt().get();
        
        return receipt.getTransactionHash();
    }
}
