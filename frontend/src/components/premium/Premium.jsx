import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../../store/userSlice";
import apiCall from "../../utils/axiosInstance";
const Premium = () => {
  const [isUserPremium, setIsUserPremium] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const verifyPremiumUser = async () => {
      const res = await apiCall.get("/premium/verify");

      if (res.data.isPremium) {
        setIsUserPremium(true);
      }
    };
    verifyPremiumUser();
  }, []);

  const handleBuyPremium = async (type) => {
    const order = await apiCall.post("/payment/create", {
      membershipType: type,
    });

    //after an order it should have dialog box open
    const { keyId, amount, currency, orderId, notes } = order.data;
    const { firstName, lastName, emailId } = notes;
    //information require to make dialogbox
    const options = {
      key: keyId,
      amount: amount,
      currency: currency,
      name: "Partner",
      description: "Find your Patner",
      order_id: orderId,
      handler: async (response) => {
        try {
          const verified = await apiCall.post("/payment/verify", response);
          setIsUserPremium(true);
          dispatch(addUser(verified.data.user));
        } catch (error) {
          console.error("Payment verification failed", error);
          alert("Payment completed, but verification failed. Please refresh and try again.");
        }
      },
      //callback_url: "http://local:5173/payment-success",
      prefill: {
        name: `${firstName} ${lastName}`,
        email: emailId,
      },
      theme: {
        color: "#FFB319",
      },
    };

    //we added script in index.html so Razorpay is attached to window object
    const rzp = new window.Razorpay(options);  //this Razorpay instance will come from script that we added in index.html
    rzp.open();
  };

  return isUserPremium ? (
    <div className="partner-empty flex flex-col items-center justify-center text-center min-h-[50vh] w-full max-w-xl mx-auto px-4 py-8 animate-fadeIn">
      <div className="partner-empty-mark" aria-hidden="true">
        👑
      </div>
      <h3 className="partner-heading">Premium Active</h3>
      <p className="text-base mt-4 leading-relaxed">
        You are already a premium cluster member. Thank you for supporting Partner!
      </p>
    </div>
  ) : (
    <div className="partner-pricing flex flex-col md:flex-row gap-5 p-2 sm:p-6 items-stretch w-full max-w-5xl mx-auto">
      {/* Silver Plan Card */}
      <div
        className="card partner-panel partner-plan flex-1 min-w-0 p-5 sm:p-8 flex flex-col gap-5 relative overflow-hidden"
      >
        {/* Subtle decorative background glow */}
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-base-content/5 to-transparent pointer-events-none" />

        <div className="grid place-items-center pt-3">
          <span className="hidden">
            Silver Plan
          </span>
          <div className="partner-plan-icon" aria-hidden="true">
            🥈 
          </div>
        </div>

        <div>
          <h2 className="font-extrabold text-[clamp(1.65rem,3.2vw,2.25rem)] text-base-content tracking-tight leading-tight">
            Silver Membership
          </h2>
          <p className="text-base text-base-content/75 mt-2">
            15 day plan — perfect for getting started
          </p>
        </div>

        <div className="divider my-0 border-base-300" />

        <ul className="flex flex-col gap-3.5 flex-1 text-base text-base-content/80">
          <li className="flex items-center gap-2.5">
            <span className="text-success font-bold text-lg" aria-hidden="true">✓</span> 50 connection requests per day
          </li>
          <li className="flex items-center gap-2.5">
            <span className="text-success font-bold text-lg" aria-hidden="true">✓</span> Silver badge visible on profile
          </li>
          <li className="flex items-center gap-2.5">
            <span className="text-success font-bold text-lg" aria-hidden="true">✓</span> Valid for 15 days
          </li>
        </ul>

        <div className="mt-4 pt-2">
          <button
            className="btn partner-silver-button w-full h-12 text-base font-bold"
            onClick={() => handleBuyPremium("silver")}
          >
            Buy Silver - ₹299
          </button>
        </div>
      </div>

      {/* Gold Plan Card */}
      <div
        className="card partner-panel partner-plan partner-plan-featured flex-1 min-w-0 p-5 sm:p-8 flex flex-col gap-5 relative overflow-hidden"
      >
        {/* Subtle decorative glow overlay */}
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-secondary/12 to-transparent pointer-events-none" />

        <span className="absolute top-3 right-3 badge badge-secondary text-xs font-semibold">
          Most Popular
        </span>

        <div className="grid place-items-center pt-3">
          <span className="hidden">
            Gold Plan
          </span>
          <div className="partner-plan-icon" aria-hidden="true">
            🥇
          </div>
        </div>

        <div>
          <h2 className="font-extrabold text-[clamp(1.65rem,3.2vw,2.25rem)] text-base-content tracking-tight leading-tight">
            Gold Membership
          </h2>
          <p className="text-base text-base-content/75 mt-2">
            1 month plan — our best value offer
          </p>
        </div>

        <div className="divider my-0 border-base-300" />

        <ul className="flex flex-col gap-3.5 flex-1 text-base text-base-content/80">
          <li className="flex items-center gap-2.5">
            <span className="text-primary font-bold text-lg" aria-hidden="true">★</span> Unlimited requests per day
          </li>
          <li className="flex items-center gap-2.5">
            <span className="text-primary font-bold text-lg" aria-hidden="true">★</span> Gold badge visible on profile
          </li>
          <li className="flex items-center gap-2.5">
            <span className="text-primary font-bold text-lg" aria-hidden="true">★</span> Valid for 1 full month
          </li>
        </ul>

        <div className="mt-4 pt-2">
          <button
            className="btn btn-secondary w-full h-12 text-base font-bold"
            onClick={() => handleBuyPremium("gold")}
          >
            Buy Gold - ₹699
          </button>
        </div>
      </div>
    </div>
  );
};

export default Premium;
