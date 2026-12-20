import { Profile } from "@/gql/graphql";


const header = {
    name: "Victoria",
    surname: "Nykytenko",
    id: "header",
    button: "Learn About Me",
    firstTitle: "fullstack",
    secondTitle: "developer",
    keyIcons: "key-icons",
    path: "/image/developer.jpg",
    text: "Hi, I'm Victoria — a developer, dancer, and dream chaser. Creating digital",
    arrow: "/svg/arrow.svg",
    location: "Kyiv, Ukraine",
    email: "kitakiv@gmail.com",
    phone: "+380500229112",
    defaultImageChange: 7000,
    buttonSignUp: {
        text: "Sign up",
        link: "/signup"
    },
    buttonLogin: {
        text: "Log in",
        link: "/login"
    },
    buttonAdmin: {
        text: "Admin",
        link: "/admin/dashboard"
    },
    profileButton: {
        svgLink: "/svg/profile.svg"
    }
}

const deafultProfile: Profile = {
    id: "header",
    name: "Victoria",
    surname: "Nykytenko",
    email: "kitakiv@gmail.com",
    phone: "+380500229112",
    location: "Kyiv, Ukraine",
    typingText: "Hi, I'm Victoria — a developer, dancer, and dream chaser. Creating digital",
    profilePhotos: ["https://cv-uploads-images-for-cv-backend-vika.s3.eu-west-1.amazonaws.com/profile/b188afa8-6277-4765-9f1f-54928588a9ec/1bdc9b3d-5061-452c-ab47-9b6caee2bdf0.png", "https://cv-uploads-images-for-cv-backend-vika.s3.eu-west-1.amazonaws.com/profile/b188afa8-6277-4765-9f1f-54928588a9ec/73386b28-7bda-4d65-94d7-c9e9e1d0f039.png", "https://cv-uploads-images-for-cv-backend-vika.s3.eu-west-1.amazonaws.com/profile/b188afa8-6277-4765-9f1f-54928588a9ec/7b73ad0c-bb8b-4287-8682-87138bad1a3d.png"],
}

export { deafultProfile };
export default header;