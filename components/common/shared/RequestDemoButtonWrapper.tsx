"use client";

import React, { Suspense } from "react";
import RequestDemoButton from "./RequestDemoButton";

interface RequestDemoButtonWrapperProps {
  setModalOpen?: (open: boolean) => void;
  className?: string;
  buttonClassName?: string;
  label?: string;
  prefixIcon?: React.ReactNode;
}

const RequestDemoButtonWrapper = (props: RequestDemoButtonWrapperProps) => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RequestDemoButton {...props} />
    </Suspense>
  );
};

export default RequestDemoButtonWrapper;
