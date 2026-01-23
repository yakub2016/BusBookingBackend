<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Booking Backend API Documentation</title>
  <script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs';
    mermaid.initialize({ startOnLoad: true });
  </script>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #f4f4f9;
      color: #333;
      margin: 0;
      padding: 0;
    }
    header {
      background: #4CAF50;
      color: white;
      padding: 2rem;
      text-align: center;
    }
    h2 {
      color: #4CAF50;
      margin-top: 2rem;
    }
    section {
      background: white;
      margin: 2rem auto;
      padding: 2rem;
      border-radius: 10px;
      max-width: 1200px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }
    pre {
      background: #f0f0f0;
      padding: 1rem;
      border-radius: 5px;
      overflow-x: auto;
    }
    code {
      color: #d63384;
      font-weight: bold;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    th, td {
      border: 1px solid #ddd;
      padding: 0.5rem 1rem;
      text-align: left;
    }
    th {
      background: #4CAF50;
      color: white;
    }
    .mermaid {
      background: #fff;
      border-radius: 10px;
      padding: 1rem;
      margin: 2rem 0;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }
  </style>
</head>
<body>

<header>
  <h1>Booking Backend API Documentation</h1>
  <p>Complete guide for User & Vendor endpoints, models, authentication flow, and API interactions</p>
</header>

<section>
  <h2>1. API Endpoints</h2>

  <h3>User Endpoints</h3>
  <table>
    <thead>
      <tr>
        <th>Method</th>
        <th>Endpoint</th>
        <th>Description</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>POST</td><td>/api/user/register</td><td>Register a new user</td></tr>
      <tr><td>POST</td><td>/api/user/login</td><td>User login and get JWT access token</td></tr>
      <tr><td>POST</td><td>/api/user/logout</td><td>Logout user and clear refresh token</td></tr>
      <tr><td>POST</td><td>/api/user/refresh</td><td>Get new access token using refresh token</td></tr>
      <tr><td>POST</td><td>/api/user/forgot-password</td><td>Send OTP for password reset</td></tr>
      <tr><td>POST</td><td>/api/user/reset-password</td><td>Reset password using OTP</td></tr>
      <tr><td>GET</td><td>/api/user/me</td><td>Get logged-in user info</td></tr>
      <tr><td>GET</td><td>/api/user/search</td><td>Search trips by 'from' & 'to'</td></tr>
      <tr><td>POST</td><td>/api/user/book</td><td>Book trip</td></tr>
      <tr><td>GET</td><td>/api/user/history</td><td>Get user's booking history</td></tr>
    </tbody>
  </table>

  <h3>Vendor Endpoints</h3>
  <table>
    <thead>
      <tr>
        <th>Method</th>
        <th>Endpoint</th>
        <th>Description</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>POST</td><td>/api/vendor/login</td><td>Vendor login</td></tr>
      <tr><td>POST</td><td>/api/vendor/logout</td><td>Vendor logout</td></tr>
      <tr><td>POST</td><td>/api/vendor/refresh</td><td>Get new access token using refresh token</td></tr>
      <tr><td>POST</td><td>/api/vendor/forgot-password</td><td>Send OTP for vendor password reset</td></tr>
      <tr><td>POST</td><td>/api/vendor/reset-password</td><td>Reset vendor password using OTP</td></tr>
      <tr><td>GET</td><td>/api/vendor/me</td><td>Get logged-in vendor info</td></tr>
      <tr><td>POST</td><td>/api/vendor/buses</td><td>Add new bus</td></tr>
      <tr><td>POST</td><td>/api/vendor/trips</td><td>Add new trip</td></tr>
      <tr><td>GET</td><td>/api/vendor/buses/bookings</td><td>Get all buses and their bookings</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>2. Database Models & Relations</h2>
  <table>
    <thead>
      <tr>
        <th>Model</th>
        <th>Relations</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>User</td><td>hasMany Bookings, hasMany UserRefreshTokens</td></tr>
      <tr><td>Vendor</td><td>hasMany Buses, hasMany VendorRefreshTokens</td></tr>
      <tr><td>Bus</td><td>belongsTo Vendor, hasMany Trips</td></tr>
      <tr><td>Trip</td><td>belongsTo Bus, hasMany Bookings</td></tr>
      <tr><td>Booking</td><td>belongsTo User, belongsTo Trip</td></tr>
      <tr><td>Otp</td><td>Used for password reset (USER or VENDOR)</td></tr>
      <tr><td>UserRefreshToken</td><td>belongsTo User</td></tr>
      <tr><td>VendorRefreshToken</td><td>belongsTo Vendor</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>3. Authentication Flow</h2>
  <ul>
    <li>JWT-based authentication for User & Vendor</li>
    <li>Access tokens expire in 15 minutes (configurable)</li>
    <li>Refresh tokens stored in DB and cookie, expire in 7 days</li>
    <li>Forgot password uses OTP email via Nodemailer</li>
  </ul>
</section>

<section>
  <h2>4. API Flow Diagram</h2>
  <div class="mermaid">
    flowchart TD
        subgraph User
            U1[Register/Login]
            U2[Search Trips]
            U3[Book Trip]
            U4[View Booking History]
            U5[Forgot/Reset Password]
        end

        subgraph Vendor
            V1[Login]
            V2[Add Bus]
            V3[Add Trip]
            V4[View Buses & Bookings]
            V5[Forgot/Reset Password]
        end

        subgraph Backend
            B1[User Controller]
            B2[Vendor Controller]
            B3[Booking Controller]
            B4[Bus/Trip Controller]
            Auth[JWT Middleware]
            Email[Nodemailer for OTP]
        end

        subgraph Database
            DB1[Users]
            DB2[Vendors]
            DB3[Buses]
            DB4[Trips]
            DB5[Bookings]
            DB6[OTPs]
            DB7[RefreshTokens]
        end

        %% User flows
        U1 --> B1
        U2 --> B3
        U3 --> B3
        U4 --> B3
        U5 --> B1

        B1 --> Auth
        B3 --> Auth
        Auth --> DB1
        B3 --> DB5
        B3 --> DB4
        B1 --> DB6
        B1 --> Email
        B1 --> DB7

        %% Vendor flows
        V1 --> B2
        V2 --> B4
        V3 --> B4
        V4 --> B4
        V5 --> B2

        B2 --> Auth
        B4 --> Auth
        Auth --> DB2
        B4 --> DB3
        B4 --> DB4
        B2 --> DB6
        B2 --> Email
        B2 --> DB7
  </div>
</section>

<section>
  <h2>5. Example Requests & Responses</h2>

  <h3>User Registration</h3>
  <pre>
POST /api/user/register
Body:
{
  "email": "john@example.com",
  "password": "123456"
}

Response:
{
  "message": "User registered successfully",
  "userId": 1
}
  </pre>

  <h3>Vendor Add Bus</h3>
  <pre>
POST /api/vendor/buses
Headers:
Authorization: Bearer &lt;access_token&gt;
Body:
{
  "busNumber": "KA-01-AB-1234",
  "totalSeats": 40
}

Response:
{
  "id": 1,
  "busNumber": "KA-01-AB-1234",
  "totalSeats": 40,
  "VendorId": 1
}
  </pre>
</section>

</body>
</html>
