"use client";

import { useState } from "react";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

interface FAQItemProps {
  question: string;
  answer: string;
}

export function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left"
      >
        <Heading level={5}>{question}</Heading>
        <span className="text-2xl text-gray-600 ml-4">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div className="mt-3">
          <Text size="base" color="muted">
            {answer}
          </Text>
        </div>
      )}
    </div>
  );
}
