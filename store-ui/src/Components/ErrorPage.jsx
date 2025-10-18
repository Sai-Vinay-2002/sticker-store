import React from "react";
import Header from "./header";
import Footer from "./Footer/Footer";
import PageTitle from "./PageTitle";
import errorImage from "../assets/util/error.png";
import { Link } from "react-router-dom";
import { useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const routeError = useRouteError();
  let errorTitle = "Oops! Something went wrong";
  let errorMessage = "An unexpected error occurred. Please try again later.";
  if (routeError) {
    errorTitle = routeError.status;
    errorMessage = routeError.data;
  }
  return (
    <div className="flex flex-col h-screen">
      <Header />
      
      <main className="flex-grow flex flex-col items-center justify-center bg-normalbg font-primary p-4">
        <div className="text-center">
          <PageTitle title={errorTitle} />
          <p className="max-w-[576px] mx-auto leading-6 my-4">
            {errorMessage}
          </p>
          <img
            src={errorImage}
            alt="Error"
            className="w-full max-w-sm max-h-[40vh] object-contain mx-auto mb-6"
          />
          <Link
            to="/home"
            className="py-2 px-5 text-lg rounded-md transition duration-200 bg-primary hover:bg-dark font-semibold text-white"
          >
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

