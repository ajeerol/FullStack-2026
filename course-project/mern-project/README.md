# Full-Stack 2025-26, FITech/LUT course

This repository includes practice work and the course project that are based on the materials and tutorials provided in the course.

## How to run the project

1. Navigate to the mern-project folder in the terminal.
2. To run the app locally, the user needs to add a .env file to store the values of NODE_ENV, PORT, MONGO_URI and JWT_SECRET.
2. Run the project with `npm run dev` (this is not a production version of the app)
3. The app will be running locally and a browser will open (check the port).
4. The user will land on the login page of the app. 
    - If user credentials already exits, the user can login with the existing credentials.
    - Else, the new user can navigate to the Register page to sign in with new credentials.
5. After login, the user can access the dashboard and browse the possible book reading list.
6. To add a new book to the reading list, the user can type the title and the author of the book.
7. After submitting, the user can see the added book in the reading list.
8. A user can search a book by clicking the *Search book* button.
9. After typing the search phrase to the search field and submitting, the user can see all the books thats title or author matches with the given phrase.
10. User can return to the previous form by clicking the button on the upper right.
11. After the use, the user can logout by clicking the logout button in the header. 
12. By typing CTRL + C in the terminal, the user can stop the project for running.