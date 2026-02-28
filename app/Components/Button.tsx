/** @format */

"use client";

import React from "react";

export const PrimaryButton = ({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) => {
  return (
    <div>
      <button
        onClick={onClick}
        type="button"
        className="text-body mb-3 rounded-lg bg-neutral-primary-soft border border-default hover:bg-neutral-secondary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
        {children}
      </button>
    </div>
  );
};

export const SecondaryButton = ({
  children,
  onClick,
  prefix,
}: {
  children: React.ReactNode;
  onClick: () => void;
  prefix?: React.ReactNode;
}) => {
  return (
    <div>
      <button
        onClick={onClick}
        type="button"
        className="text-body mb-3 rounded-lg bg-blue-400 text-black  border border-default hover:bg-neutral-secondary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary-soft shadow-xs font-bold leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
        <div>{prefix}</div>
        <div>{children}</div>
      </button>
    </div>
  );
};
