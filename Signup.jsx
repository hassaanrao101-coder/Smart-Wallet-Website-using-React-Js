import React, { useState } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});

  const handleNameChange = (e) => {
    const { name, value } = e.target;
    const onlyLetters = value.replace(/[^A-Za-z]/g, "");
    setFormData((prev) => ({
      ...prev,
      [name]: onlyLetters,
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSignup = () => {
    const { firstname, lastname, email, password, confirmPassword, terms } = formData;
    const newErrors = {};

    if (!firstname) newErrors.firstname = "First name is required.";
    if (!lastname) newErrors.lastname = "Last name is required.";
    if (!email) newErrors.email = "Email is required.";
    if (!password) newErrors.password = "Password is required.";
    if (!confirmPassword) newErrors.confirmPassword = "Please confirm your password.";

    // ✅ Password Strength Validation
    if (password && password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long.";
    }

    const nameRegex = /^[A-Za-z]+$/;
    if (firstname && !nameRegex.test(firstname))
      newErrors.firstname = "First name should contain only letters.";
    if (lastname && !nameRegex.test(lastname))
      newErrors.lastname = "Last name should contain only letters.";

    if (email && !email.endsWith("@gmail.com"))
      newErrors.email = "Email must end with @gmail.com";

    if (password && confirmPassword && password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";

    if (!terms) newErrors.terms = "Please accept the Terms & Privacy Policy.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const balance = Math.floor(1000 + Math.random() * 9000);

    const newUser = {
      firstname,
      lastname,
      email,
      password,
      username: email.split("@")[0],
      balance,
    };

    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));
    localStorage.setItem(`userBalance_${newUser.username}`, balance);

    alert(`Account Created Successfully! Your balance is Rs. ${balance}`);
    window.location.href = "login";
  };

  return (
    <div className="bg-purple-900 min-h-screen flex items-center justify-center">
      <div className="w-[450px] bg-white rounded-xl shadow-md p-6">
        <h1 className="font-bold text-4xl mb-2">Sign up</h1>
        <h3 className="text-center text-gray-400 font-light mb-4">
          Please fill in this form to create an account!
        </h3>
        <hr className="border border-gray-150 my-2" />

        <div className="flex space-x-4 mt-4">
          <div>
            <input
              name="firstname"
              value={formData.firstname}
              onChange={handleNameChange}
              placeholder="First name"
              className="w-[180px] p-2 bg-gray-100 text-gray-900 rounded-md border border-gray-300"
            />
            {errors.firstname && (
              <p className="text-red-500 text-sm mt-1">{errors.firstname}</p>
            )}
          </div>
          <div>
            <input
              name="lastname"
              value={formData.lastname}
              onChange={handleNameChange}
              placeholder="Last name"
              className="w-[180px] p-2 bg-gray-100 text-gray-900 rounded-md border border-gray-300"
            />
            {errors.lastname && (
              <p className="text-red-500 text-sm mt-1">{errors.lastname}</p>
            )}
          </div>
        </div>

        <div className="mt-4">
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-[380px] p-2 bg-gray-100 text-gray-900 rounded-md border border-gray-300"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div className="mt-4">
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-[380px] p-2 bg-gray-100 text-gray-900 rounded-md border border-gray-300"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <div className="mt-4">
          <input
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            className="w-[380px] p-2 bg-gray-100 text-gray-900 rounded-md border border-gray-300"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <label className="flex items-center text-sm text-gray-700 mt-4">
          <input
            name="terms"
            type="checkbox"
            checked={formData.terms}
            onChange={handleChange}
            className="w-4 h-4"
          />
          <span className="ml-2">
            I accept the{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Terms of Use
            </a>{" "}
            &{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
          </span>
        </label>
        {errors.terms && (
          <p className="text-red-500 text-sm mt-1">{errors.terms}</p>
        )}

        <button
          onClick={handleSignup}
          className="bg-blue-400 text-white w-36 h-12 rounded-md mt-6"
        >
          Sign Up
        </button>

        <div className="flex justify-center mt-4 space-x-2">
          <h3>If you have an account?</h3>
          <a href="login" className="text-blue-600 hover:underline">
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default Signup;
