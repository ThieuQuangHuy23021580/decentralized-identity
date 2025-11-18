# Hướng dẫn Deploy Production

## 🧪 Deploy Smart Contract trên Ganache Local (môi trường mặc định)

1. Đảm bảo Ganache đang chạy `http://127.0.0.1:7545`
2. Deploy:
```bash
cd blockchain
npx hardhat run scripts/deploy.js --network ganache
```
3. Lưu contract address và cập nhật backend/frontend

> Khi đã sẵn sàng lên môi trường công khai (testnet/mainnet), làm theo hướng dẫn bên dưới.

## 🌐 Deploy Smart Contract lên Mainnet

**CẢNH BÁO**: Deploy lên mainnet sẽ tốn phí thật (ETH). Chỉ deploy khi đã test kỹ.

1. Cập nhật `hardhat.config.js` với mainnet network:
```javascript
mainnet: {
  url: "https://mainnet.infura.io/v3/YOUR_PROJECT_ID",
  accounts: ["YOUR_PRIVATE_KEY"],
  chainId: 1
}
```

2. Deploy:
```bash
npx hardhat run scripts/deploy.js --network mainnet
```

3. Verify contract (optional nhưng khuyến nghị):
```bash
npx hardhat verify --network mainnet CONTRACT_ADDRESS
```

## 🖥️ Deploy Backend

### Option 1: Local Server
1. Build JAR file:
```bash
cd blockchain/demo
mvn clean package
```

2. Run:
```bash
java -jar target/demo-0.0.1-SNAPSHOT.jar
```

### Option 2: Docker
1. Tạo Dockerfile:
```dockerfile
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY target/demo-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

2. Build và run:
```bash
docker build -t identity-backend .
docker run -p 8080:8080 \
  -e INFURA_URL=http://127.0.0.1:7545 \
  -e PRIVATE_KEY=GANACHE_PRIVATE_KEY \
  -e CONTRACT_ADDRESS=your_address \
  identity-backend
```

### Option 3: Cloud (AWS, GCP, Azure)
- Sử dụng các service như AWS Elastic Beanstalk, Google Cloud Run, Azure App Service
- Set environment variables cho blockchain config

## 🎨 Deploy Frontend

### Option 1: Vercel
1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
cd frontend
vercel
```

3. Set environment variables trong Vercel dashboard

### Option 2: Netlify
1. Build:
```bash
cd frontend
npm run build
```

2. Deploy folder `build` lên Netlify
3. Set environment variables trong Netlify dashboard

### Option 3: Static Hosting (GitHub Pages, AWS S3)
1. Build:
```bash
cd frontend
npm run build
```

2. Deploy folder `build` lên hosting service

## 🔒 Security Best Practices

1. **Environment Variables**: Không hardcode sensitive data
2. **HTTPS**: Luôn sử dụng HTTPS cho production
3. **Private Keys**: Không lưu private key trong code
4. **Rate Limiting**: Thêm rate limiting cho API
5. **Input Validation**: Validate tất cả input từ user
6. **Error Handling**: Không expose sensitive error messages

## 📊 Monitoring

- Monitor blockchain transactions qua Etherscan
- Monitor backend logs
- Monitor frontend errors (Sentry, LogRocket)
- Monitor gas prices cho transactions

## 🔄 CI/CD

Có thể setup CI/CD pipeline với:
- GitHub Actions
- GitLab CI
- Jenkins

Example GitHub Actions workflow cho automated deployment sẽ được thêm sau.


