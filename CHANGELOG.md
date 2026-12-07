# INFR3120_Fall2026_Project Log
## v0.5.1
### Added
- Tried (really did) to connect angular and express but failed. 

### Improvement
- Fixed navbar not being highlighted when on login page

## changes to app.css by Aksayan Nirmalan
### Added
- background linear gradient
- font
## v0.5.0 by Marcus Pasco
### Added
- Added the angular framework and installed the same modules from server side
- Angular components are up to date with lesson (the products and users are not implemented yet)

## v0.4.2 by Marcus Pasco
### Improvements
- Relocated files into the server folder
- Added .gitignore and dotenv for hiding the server connection

## v0.4.1 by Alvin Li
### Improvements
- Changed it so that once /register is completed, it redirects to login page, instead of product page
- Made db.js compatible with MongoDB when authenticating user

## v0.4.0 by Alvin Li
### Added
- Functional login and register pages, where a user can create an account and it will be saved to the database
- Changed it so that you may only browse products (and add to cart) while not logged in. You must be logged in to edit, delete and add products

### Improvements
- Changed navbar to show login if not logged in, and logout with welcome, username if already logged in. Will not show both at once
- Updated README.md file pertaining external code usage

### Notes
- Changed db.js back to local database, for testing purposes, will change to cloud hosted one after changes are fully complete.

## v0.3.1 by Alvin Li
### Improvements
- Removed unneccessary ejs file in views 

## v0.3.0 by Marcus Pasco
### Added
- "Functional" check out where users "buy" the product (nothing really happens just simulation)
- README.md file pertaining external code usage

### Improvements
- Removed checkout button on nav bar
- Removed uneccessary zip files from project folder

## v0.2.0 by Marcus Pasco
### Added
- More database connection operations (All CRUD operations) --> **Stil only local database**
- Introduced fontawesom and included some icons

### Improvements
- Fixed problem with logo not showing on header/footer

## v0.1.2 by Alvin Li
### Added
- Added navigation to add product 
- Added or function with navbar to load Browse Products page even when on the add part
- Added text to home page as well as redirect to login

### Improvements
- Fixed navbar not focusing when on Browse Products page due to incorrect naming
- Changed input type to numbers on "price" functionality in add product page
- Changed footer to reflect company name with logo
- Made it so when "Home Hub" button was pressed it sends user to home page (originally did nothing)

## v0.1.1 by Aksayan Nirmalan
### Added
- Add page to products
- Created logo and company name 

## v0.1.0 by Marcus Pasco
### Added
- Configuration for database connections (connecting and read function only) --> **Only local database though**

### Improvements
- Rearranged and renamed files/folders to have a cleaner project
- Fixed some errors regarding file pathing

## v0.0.3 by Alvin Li
### Added
- Routes: modified homepage to be / instead of /home in order to load by default
- Basic checkout page that collects information and emails it to fulfillment (placeholder email currently)
- Browsing page and route that maps to it

### Improvements
- Navbar: added if/else statements to only load page user is active on
- Removed duplicate login page routing in index.js

## v0.0.2 by Aksayan Nirmalan
### Added
- created view ejs for login, checkout and partial view for navbar
Mark Otto, J. T. (n.d.). Navbar. · Bootstrap v5.0. https://getbootstrap.com/docs/5.0/components/navbar/ 

### Improvements

## v0.0.1 by Marcus Pasco
### Added
- Ejs files: unified header & footer and home page format

### Improvements

## v0.0.0 by Marcus Pasco
### Added
- Generated the expreess-generator skeleton format

### Improvements

