# Database Schema

## Collections

### Users

User accounts and device information.

```typescript
{
  _id: ObjectId
  phone: string              // +971XXXXXXXXX format (unique)
  deviceFingerprint: string  // Device identifier
  ipAddress: string          // IP address on registration
  isActive: boolean          // Account active status
  isBlocked: boolean         // Spam/abuse block status
  accessCodeUsed: boolean    // Has active access code
  accessCodeExpiresAt: Date  // When access code expires
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- `phone` (unique)
- `deviceFingerprint`
- `ipAddress`

### Ads

Classified advertisements posted by users.

```typescript
{
  _id: ObjectId
  title: string              // Ad title (max 200 chars)
  description: string        // Ad description (max 5000 chars)
  price: number              // Price in AED (optional)
  priceOnRequest: boolean    // If no fixed price
  location: string           // Location/emirate
  phone: string              // Contact phone (+971 format)
  contactMethod: enum        // "call" | "whatsapp" | "both"
  images: [string]           // Max 4 image URLs
  userId: ObjectId           // Reference to User
  isApproved: boolean        // Admin approval status
  isActive: boolean          // Still active/not deleted
  viewCount: number          // Number of views
  expiresAt: Date            // Auto-expiry date (optional)
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `isApproved` + `isActive`
- `createdAt` (descending)

### AccessCodes

One-time use premium access codes.

```typescript
{
  _id: ObjectId
  code: string               // Unique code (uppercase, 10+ chars)
  isUsed: boolean            // Whether code has been used
  usedBy: ObjectId           // User who used it (optional)
  usedAt: Date               // When code was used
  expiresAt: Date            // Expiry date
  deviceFingerprint: string  // Locked to device (optional)
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- `code` (unique)
- `isUsed`
- `expiresAt`

### Devices

Device fingerprints and abuse tracking.

```typescript
{
  _id: ObjectId
  fingerprint: string        // Device fingerprint (unique)
  ipAddress: string          // IP address
  userAgent: string          // Browser user agent
  accountCount: number       // Number of accounts on device
  isBlocked: boolean         // Device block status
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- `fingerprint` (unique)
- `ipAddress`

### Logs

Activity logs for monitoring and security.

```typescript
{
  _id: ObjectId
  type: enum                 // "login" | "ad_created" | "ad_deleted" | "code_used" | "suspicious" | "access_denied"
  userId: ObjectId           // User (optional, for anonymous actions)
  ipAddress: string          // Request IP address
  deviceFingerprint: string  // Device identifier
  details: any               // Additional data (JSON)
  createdAt: Date
}
```

**Indexes:**
- `type` + `createdAt` (descending)
- `userId`

## Key Design Decisions

### Phone Number Format
- Validated as UAE format: `+971XXXXXXXXX` (9 digits after +971)
- Stored as-is for consistency

### Device Fingerprinting
- Combines user agent, canvas, timezone, and hardware info
- Base64 encoded for storage
- Used to prevent multi-device code abuse

### Access Codes
- 12-character alphanumeric format
- Device-locked after first use
- Expires at end of day (24h from creation or specified expiry)
- One-time use only

### Ad Deletion
- Soft delete via `isActive` flag (preserves history)
- Can be changed to hard delete if needed
- Auto-expiry date for inactive ads

### Rate Limiting Tracked via
- IP address
- middleware/express-rate-limit (in-memory)
- Can upgrade to Redis in production

## Data Retention

- **Logs**: 90 days (configurable)
- **Access Codes**: Until expiry + 30 days
- **Ads**: Indefinitely (or configurable expiry)
- **Users**: Until deletion request

## Security Considerations

1. Phone numbers never exposed in API responses (except to ad creator)
2. Device fingerprints hashed for comparison
3. Rate limiting on sensitive operations
4. Audit logs for all critical operations
5. IP geolocation can be added to Logs
6. User blocking for spam/abuse detection
