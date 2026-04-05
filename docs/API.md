# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

All authenticated endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### POST /auth/login
Login or register with phone number.

**Request:**
```json
{
  "phone": "+971501234567",
  "deviceFingerprint": "base64_encoded_fingerprint"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "phone": "+971501234567",
    "accessCodeUsed": false
  }
}
```

#### GET /auth/me
Get current authenticated user.

**Response:**
```json
{
  "id": "user_id",
  "phone": "+971501234567",
  "accessCodeUsed": false,
  "accessCodeExpiresAt": "2024-04-05T23:59:59Z"
}
```

### Ads

#### POST /ads
Create a new ad (requires authentication).

**Request:**
```json
{
  "title": "iPhone 13",
  "description": "Like new condition",
  "price": 2000,
  "priceOnRequest": false,
  "location": "Dubai, Marina",
  "phone": "+971501234567",
  "contactMethod": "both",
  "images": ["url1", "url2"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Ad created successfully",
  "ad": { ... }
}
```

#### GET /ads
Get all approved ads (paginated).

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

**Response:**
```json
{
  "ads": [ ... ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "pages": 5
  }
}
```

#### GET /ads/user/my-ads
Get current user's ads (requires authentication).

#### GET /ads/:id
Get a specific ad by ID.

#### PUT /ads/:id
Update an ad (requires authentication, user must be owner).

**Request:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  ...
}
```

#### DELETE /ads/:id
Delete an ad (requires authentication, user must be owner).

### Access Codes

#### POST /codes/use
Use an access code to enable unlimited ads for today.

**Request:**
```json
{
  "code": "ABC123XYZ456",
  "deviceFingerprint": "base64_encoded_fingerprint"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Access code activated successfully",
  "expiresAt": "2024-04-05T23:59:59Z"
}
```

#### POST /codes/generate
Generate new access codes (admin only).

**Request:**
```json
{
  "count": 100,
  "expiresInDays": 30
}
```

**Response:**
```json
{
  "success": true,
  "message": "100 access codes generated",
  "codes": [
    {
      "code": "ABC123XYZ456",
      "expiresAt": "2024-05-05T23:59:59Z"
    }
  ]
}
```

#### GET /codes/stats
Get access code statistics (admin only).

**Response:**
```json
{
  "total": 100,
  "used": 45,
  "unused": 55,
  "expired": 5,
  "usageRate": "45.00%"
}
```

## Error Responses

All errors return appropriate HTTP status codes:

```json
{
  "error": "Error message"
}
```

### Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Server Error

## Rate Limiting

- Login: 5 requests per 15 minutes
- Ad Creation: 10 requests per hour
- Code Verification: 3 requests per 15 minutes
- General API: 100 requests per minute

## Examples

### Login Example

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "+971501234567",
    "deviceFingerprint": "eyJ..."
  }'
```

### Create Ad Example

```bash
curl -X POST http://localhost:5000/api/ads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "title": "iPhone 13",
    "description": "Like new",
    "price": 2000,
    "priceOnRequest": false,
    "location": "Dubai",
    "phone": "+971501234567",
    "contactMethod": "both"
  }'
```
