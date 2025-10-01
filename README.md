
# Create and Configure a Static Website With S3 and CloudFront

## Project Overview
In this project, I have hosted my **Personal Finance Tracker** static website using **Amazon Simple Storage Service (S3)** and **Amazon CloudFront**.  
S3 provides secure, fast, and scalable storage, while CloudFront serves as a **Content Delivery Network (CDN)** to improve global performance and provide HTTPS access.

The goal of this project is to demonstrate how to configure static website hosting on S3 and integrate it with CloudFront for better speed, security, and reliability.

---

## Project Objectives
- Configure static website hosting on Amazon S3  
- Configure static websites to work with CloudFront distributions  
- Deliver website securely over HTTPS using CloudFront  

---

## Prerequisites
- AWS account with admin access  
- Basic knowledge of:  
  - Creating and navigating S3 buckets  
  - Uploading files to S3  
  - Creating CloudFront distributions  

---

## Step 1: Logging In to the AWS Management Console
Login to your AWS account using your credentials at [AWS Console](https://aws.amazon.com/console/).  

---

## Step 2: Creating an Amazon S3 Bucket for a Static Website
1. In the AWS Console search bar, enter **S3** and open the service.  
2. Click **Create bucket**.  
3. Enter the following:  
   - **Bucket name:** `finance-tracker-<your-unique-id>`  
   - **Region:** Choose your closest region  
   - **ACLs:** Enable  
   - **Block Public Access:** Uncheck *Block all public access*  
   - Confirm by checking the acknowledgement box  
4. Click **Create bucket**.  

### Enable Static Website Hosting
1. Open your bucket and go to the **Properties** tab.  
2. Scroll down to **Static website hosting** → Click **Edit**.  
3. Select **Enable** and set:  
   - **Index document:** `index.html`  
   - **Error document:** `index.html`  
4. Save changes.  

---

## Step 3: Uploading Website Files to the S3 Bucket
1. Go to the **Objects** tab.  
2. Click **Upload** → Add files.  
3. Select all files from your project folder (index.html, chart.html, style.css, chart.js, etc.).  
   > ⚠️ Make sure you upload the **files directly**, not the parent folder.  
4. Click **Upload**.  

### Set Bucket Policy for Public Access
1. Go to the **Permissions → Bucket Policy** section.  
2. Paste the following (replace `YOUR_BUCKET_NAME` with your actual bucket name):  

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadAccess",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    }
  ]
}
```

3. Save changes.  

### Test Website from S3
- Copy the **Bucket website endpoint** from the Properties tab.  
- Open it in your browser → your static website should load.  

---

## Step 4: Creating a CloudFront Distribution for the Website
1. In the AWS Console search bar, enter **CloudFront** and open the service.  
2. Click **Create Distribution**.  
3. Under **Origin Settings**:  
   - Origin domain: Select your S3 bucket (not the website endpoint).  
   - Origin access: Configure with **Origin Access Control (OAC)** to restrict direct bucket access.  
4. Default cache behavior: Leave default.  
5. Viewer settings:  
   - Redirect HTTP to HTTPS  
6. Settings:  
   - Default root object: `index.html`  
   - Price class: Use only North America and Europe (for lower cost).  
7. Click **Create Distribution**.  

### Update S3 Bucket Policy for CloudFront
1. CloudFront will provide a **policy snippet** for your S3 bucket.  
2. Replace the old public-read bucket policy with the CloudFront OAC policy.  
3. Enable **Block Public Access** in the bucket (recommended).  

### Test Website with CloudFront
- Once status shows **Enabled** (takes 10–15 minutes), copy the **Distribution Domain Name**.  
- Open in your browser:  
  ```
  https://<your-distribution-id>.cloudfront.net
  ```
- Your site is now live over HTTPS.  

---

## Summary
In this project, I:  
- Created an Amazon S3 bucket and configured it for static website hosting  
- Uploaded my **Personal Finance Tracker** static website files  
- Set permissions for public access and later secured access with CloudFront  
- Created a CloudFront distribution to serve content securely and globally  

With this setup, my project website is:  
- **Scalable** (via S3)  
- **Fast** (via CloudFront CDN)  
- **Secure** (served over HTTPS)  

This project demonstrates deploying a **production-ready static website** using AWS S3 and CloudFront.
