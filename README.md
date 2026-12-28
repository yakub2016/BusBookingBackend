# Bus Booking System API

This is a **Bus Booking System Backend API** built with **Node.js, Express, Sequelize (MySQL)**.  
It supports **Users** to register, login, search trips, book tickets, and view history.  
**Vendors** can manage buses, trips, and view bookings per bus.

---

## Table of Contents

- [Features](#features)  
- [Technologies](#technologies)  
- [Setup & Installation](#setup--installation)  
- [Environment Variables](#environment-variables)  
- [API Endpoints](#api-endpoints)  
  - [User](#user-endpoints)  
  - [Vendor](#vendor-endpoints)  
- [Database Models](#database-models)  
- [Authentication](#authentication)  
- [API Flow Diagram](#api-flow-diagram)  
- [License](#license)  

---

## Features

### User
- Register, login, logout  
- Password reset using OTP  
- Search trips by origin & destination  
- Book a trip  
- View booking history  

### Vendor
- Login, logout  
- Password reset using OTP  
- Add buses and trips  
- View buses with booking counts per trip  

---

## Technologies
- Node.js & Express  
- Sequelize ORM (MySQL)  
- JWT Authentication (Access & Refresh Tokens)  
- Nodemailer for sending OTP emails  
- bcrypt for password hashing  

---

## Setup & Installation

1. Clone the repository  

```bash
git clone <https://github.com/yakub2016/BusBookingBackend>
cd booking
  +--------+          +-------------+          +--------+
  |  User  | <------> |  Backend    | <------> |  DB    |
  +--------+          +-------------+          +--------+
      |                    |                     |
      | Register/Login     |                     |
      |------------------> |                     |
      |                    | Sequelize ORM       |
      |                    |------------------> |
      |                    |                     |
      | Book Trip/Search   |                     |
      |------------------> |                     |
      |                    | Query Trips/Booking|
      |                    |------------------> |
      |                    |                     |
      | View History       |                     |
      |<------------------ |                     |
      |                    |                     |
  +--------+               |                     |
  | Vendor | <------------>|                     |
  +--------+               |                     |
      | Manage Buses/Trips |                     |
      |------------------> |                     |
      | View Bookings       |                     |
      |<------------------ |                     |




---




