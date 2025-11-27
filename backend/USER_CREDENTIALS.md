# Default User Credentials

The system comes with three pre-seeded users for testing and development:

## Admin User
- **Email**: `admin@caregiver.com`
- **Password**: `admin123`
- **Role**: ADMIN
- **Access**: Full system access - manage caregivers, customers, packages, requests, assignments, invoices

## Customer User
- **Email**: `customer@caregiver.com`
- **Password**: `customer123`
- **Role**: CUSTOMER
- **Access**: Customer portal - manage patients, create care requests, view invoices

## Caregiver User
- **Email**: `caregiver@caregiver.com`
- **Password**: `caregiver123`
- **Role**: CAREGIVER
- **Access**: Caregiver portal - view assignments, manage profile

---

## How Users Are Created

Users are created in two ways:

1. **Liquibase Changelog** (`data-V1-seed-admin-user.yaml`):
   - Seeds users on first database initialization
   - Uses BCrypt hashed passwords

2. **AdminUserInitializer** (Java):
   - Runs on every application startup
   - Creates users if they don't exist
   - Updates passwords if users exist (for development/testing)
   - Ensures users are always available with correct passwords

---

## Security Note

⚠️ **These are default credentials for development only!**

In production:
- Change all default passwords immediately
- Use strong, unique passwords
- Consider disabling default user creation
- Implement proper password policies

