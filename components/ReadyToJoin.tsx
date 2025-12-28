import { ArrowRight, CheckCircle } from "lucide-react";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";

const ReadyToJoin = () => {
  return (
    <section className="bg-linear-to-br from-amber-50 to-orange-50 py-16 px-4 rounded-2xl">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Ready to Transform Your Restaurant Marketing?
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of restaurant owners who are already using MRP Shoin to increase customer engagement, boost reviews, and drive repeat business.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-center justify-center space-x-2 text-gray-700">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-sm">No Credit Card Required</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-gray-700">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-sm">Setup in Minutes</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-gray-700">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-sm">Cancel Anytime</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <RequestDemoButtonWrapper
            label="Get Started Now"
            buttonClassName="cursor-pointer border border-[#C07F02] bg-linear-to-r from-[#C07F02] via-[#f2dc69] to-[#C07F02] rounded-lg text-white font-bold px-8 py-4 text-lg flex items-center"
            prefixIcon={<ArrowRight className="w-5 h-5" />}
          />
        </div>

        <p className="text-sm text-gray-500 mt-6">
          Join 500+ restaurants already growing with MRP Shoin
        </p>
      </div>
    </section>
  );
};

export default ReadyToJoin;