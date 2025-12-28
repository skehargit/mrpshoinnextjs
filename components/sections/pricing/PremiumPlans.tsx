"use client";

import type { Dispatch, ReactNode, SetStateAction } from "react";
import { IoCheckmark } from "react-icons/io5";
import { Gift, Zap, Crown, Rocket, Sparkles, ArrowRight } from "lucide-react";

type PremiumPlansProps = {
  currency: string;
  setCurrency: Dispatch<SetStateAction<string>>;
};

type PlanName = "Base Plan" | "Automate" | "Dominate";

const PremiumPlans = ({ currency, setCurrency }: PremiumPlansProps) => {
  const plans: Array<{
    name: PlanName;
    price: string;
    description: string;
    features: string[];
    buttonText: string;
    buttonLink: string;
  }> = [
    {
      name: "Base Plan",
      price: "₹499/mo",
      description: "Get started with our basic features",
      features: [
        "Google Review Booster",
        "Zomato Swiggy customer capture",
        "Loyalty Points",
        "VIP Membership",
        "Refer and Earn",
        "Smart Feedback",
        "Menu QR",
        "Transaction SMS",
      ],
      buttonText: "Get Started",
      buttonLink: "https://razorpay.me/@mrpshop?amount=5988&description=Base%20Plan%20-%20Annual%20Subscription",
    },
    {
      name: "Automate",
      price: "₹1799/mo",
      description: "Unlock powerful marketing tools",
      features: [
        "Base Plan Features",
        "Custom Branded Whatsapp Integration",
        "Bulk Whatsapp Marketing",
        "Birthday/Anniversary Message Scheduler",
        "Whatsapp points update",
        "Insta Creator (1500 credits)",
        "POS Integration",
      ],
      buttonText: "Automate Now",
      buttonLink: "https://razorpay.me/@mrpshop?amount=20388&description=Automate%20Plan%20-%20Annual%20Subscription",
    },
    {
      name: "Dominate",
      price: "₹2999/mo",
      description: "Scale your business with advanced features",
      features: [
        "Automate Plan Features",
        "Whatsapp Chatbot",
        "Ordering Website",
        "Unlimited Insta Creator",
        "Social Channel Agent"
      ],
      buttonText: "Dominate Now",
      buttonLink: "https://razorpay.me/@mrpshop?amount=35988&description=Dominate%20Plan%20-%20Annual%20Subscription",
    },
  ];

  const icons: Record<PlanName, ReactNode> = {
    "Base Plan": <Gift className="h-10 w-10 text-yellow-500" />,
    Automate: <Zap className="h-10 w-10 text-blue-500" />,
    Dominate: <Crown className="h-10 w-10 text-purple-500" />,
  };

  void currency;
  void setCurrency;

  const getButtonClass = (planName: string) => {
    switch (planName) {
      case "Dominate":
        return "bg-linear-to-r from-purple-500 via-purple-600 to-indigo-600 text-white hover:from-purple-600 hover:via-purple-700 hover:to-indigo-700 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50";
      case "Automate":
        return "bg-linear-to-r from-blue-500 via-blue-600 to-cyan-500 text-white hover:from-blue-600 hover:via-blue-700 hover:to-cyan-600 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50";
      default:
        return "bg-linear-to-r from-yellow-400 via-amber-500 to-orange-500 text-black hover:from-yellow-500 hover:via-amber-600 hover:to-orange-600 shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50";
    }
  };

  const getBorderClass = (planName: string) => {
    if (planName === "Automate") return "border-blue-500 border-2";
    if (planName === "Dominate") return "border-purple-500 border-2";
    return "border-gray-200";
  };

  // Get accent color for each plan
  const getAccentColor = (planName: string) => {
    switch (planName) {
      case "Dominate": return "text-purple-600";
      case "Automate": return "text-blue-600";
      default: return "text-amber-600";
    }
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative border rounded-2xl shadow-sm flex flex-col bg-white transition-transform duration-300 hover:scale-105 hover:shadow-xl ${getBorderClass(
              plan.name
            )}`}
          >
            {plan.name === "Automate" && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-linear-to-r from-blue-500 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-black tracking-wide uppercase animate-pulse">
                🔥 Most Popular
              </div>
            )}
            {plan.name === "Dominate" && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-linear-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-black tracking-wide uppercase">
                🚀 Growth Max
              </div>
            )}
            <div className="p-8 grow flex flex-col">
              <div className="text-center mb-6">
                <div className="inline-block p-3 bg-gray-100 rounded-full mb-4">
                  {icons[plan.name]}
                </div>
                <h3 className="text-3xl font-black tracking-tight text-gray-900">
                  {plan.name}
                </h3>
                <p className="text-gray-500 mt-2 h-12 italic">{plan.description}</p>
              </div>
              <p className="text-5xl font-black tracking-tight text-center my-4 bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
                {plan.price}
              </p>
              <ul className="space-y-3 mt-6 grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <IoCheckmark className={`text-xl mt-0.5 mr-3 shrink-0 ${getAccentColor(plan.name)}`} />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => window.open(plan.buttonLink, "_blank")}
                className={`mt-10 w-full font-black text-lg py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-2 uppercase tracking-wide group ${getButtonClass(
                  plan.name
                )}`}
              >
                {plan.name === "Base Plan" && <Sparkles className="h-5 w-5 group-hover:animate-pulse" />}
                {plan.name === "Automate" && <Zap className="h-5 w-5 group-hover:animate-bounce" />}
                {plan.name === "Dominate" && <Rocket className="h-5 w-5 group-hover:animate-bounce" />}
                {plan.buttonText}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PremiumPlans;
