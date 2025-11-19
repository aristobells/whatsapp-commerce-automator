# WhatsApp Commerce Automator

A production-ready multi-tenant commerce automation system that processes orders and payments via WhatsApp.

## 🎯 Features Demonstrated
- Multi-tenant Architecture with PostgreSQL Row-Level Security
- WhatsApp Order Processing via Twilio API  
- n8n Workflow Automation
- Payment Webhook Integration
- RESTful API with NestJS & TypeORM

## 📸 n8n Workflows
![Order Processing Workflow b4](./png/order-processing-b4-excution.jpg)
![Order Processing Workflow after](./png/order-processing-after-excution.jpg)
![Payment Confirmation Workflow b4 exec](./png/payment-processing-b4-excution.jpg)
![Payment Confirmation Workflow after exec](./png/payment-processing-after-excution.jpg)
![Order Processing HTTP request](./png/order-processing-http-request.jpg)
![Payment HTTP request](./png/payment-httRequest.jpg)
![WhatsApp](./png/twilio.jpeg)


## 🛠 Tech Stack
- **Backend**: NestJS, TypeORM, PostgreSQL
- **Security**: Row-Level Security (RLS)
- **Automation**: n8n
- **APIs**: Twilio WhatsApp, Payment Webhooks


# API Endpoints

## Orders
- `POST /orders` - Create new order
- `PATCH /orders/:id` - Update order status
- `GET /orders/business/:phone` - Get business orders

## Payment
- `POST /payment/webhook` - Process payment notifications
- `GET /payment/status/:orderId` - Check payment status

