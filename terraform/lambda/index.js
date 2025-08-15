'use strict';

// Import AWS SDK v3 modules
const { S3Client, GetObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const simpleParser = require('mailparser').simpleParser;

// Initialize clients
const s3Client = new S3Client({ region: process.env.REGION });

// Environment variables
const DOMAIN = process.env.DOMAIN;
const EMAIL_BUCKET = process.env.EMAIL_BUCKET;
const REGION = process.env.REGION;
const ALLOWED_DOMAINS = (process.env.ALLOWED_DOMAINS || '').split(',');

exports.handler = async (event) => {
  console.log('Received event:', JSON.stringify(event, null, 2));
  
  // Process each record (email)
  for (const record of event.Records) {
    try {
      // Extract S3 object info
      const s3Info = record.s3;
      const bucketName = s3Info.bucket.name;
      const objectKey = decodeURIComponent(s3Info.object.key.replace(/\+/g, ' '));
      
      console.log(`Processing email from S3: ${bucketName}/${objectKey}`);
      
      // Get the email from S3
      const getObjectCommand = new GetObjectCommand({
        Bucket: bucketName,
        Key: objectKey
      });
      const data = await s3Client.send(getObjectCommand);
      
      // Parse the email
      const email = await simpleParser(data.Body);
      
      // Extract email details
      const subject = email.subject || '(No subject)';
      const from = email.from.text;
      const to = email.to.text;
      
      // Log email details to CloudWatch
      console.log('Email Details:');
      console.log(`From: ${from}`);
      console.log(`To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Date: ${email.date}`);
      
      // Log email body
      console.log('Email Body:');
      if (email.html) {
        console.log('HTML Content Available (truncated):');
        console.log(email.html.substring(0, 1000) + (email.html.length > 1000 ? '...' : ''));
      } 
      
      if (email.text) {
        console.log('Text Content:');
        console.log(email.text);
      }
      
      // Log attachments if any
      if (email.attachments && email.attachments.length > 0) {
        console.log(`Attachments: ${email.attachments.length}`);
        email.attachments.forEach((attachment, index) => {
          console.log(`Attachment ${index + 1}: ${attachment.filename} (${attachment.contentType})`);
        });
      } else {
        console.log('No attachments');
      }
      
      console.log('Email logging complete');
      
      // Delete the email from S3 after processing
      const deleteObjectCommand = new DeleteObjectCommand({
        Bucket: bucketName,
        Key: objectKey
      });
      await s3Client.send(deleteObjectCommand);
      
      console.log(`Deleted processed email from S3: ${bucketName}/${objectKey}`);
    } catch (error) {
      console.error('Error processing email:', error);
      throw error;
    }
  }
  
  return {
    statusCode: 200,
    body: JSON.stringify('Email processing complete')
  };
};


