"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type CountryCapital = {
  country: string;
  capital: string;
};

const data: CountryCapital[] = [
  { country: "France", capital: "Paris" },
  { country: "Japan", capital: "Tokyo" },
  { country: "Brazil", capital: "Brasília" },
  { country: "Canada", capital: "Ottawa" },
  { country: "Australia", capital: "Canberra" },
  { country: "Germany", capital: "Berlin" },
  { country: "India", capital: "New Delhi" },
  { country: "Mexico", capital: "Mexico City" },
  { country: "Russia", capital: "Moscow" },
  { country: "South Africa", capital: "Pretoria" },
];

export default function CapitalQuiz() {
  const [question, setQuestion] = useState<CountryCapital | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>("");

  useEffect(() => {
    loadNewQuestion();
  }, []);

  const loadNewQuestion = () => {
    const random = data[Math.floor(Math.random() * data.length)];
    setQuestion(random);
    const wrongOptions = data
      .filter((c) => c.capital !== random.capital)
      .map((c) => c.capital);
    const shuffled = wrongOptions.sort(() => Math.random() - 0.5);
    const selectedOptions = [random.capital, ...shuffled.slice(0, 3)];
    setOptions(selectedOptions.sort(() => Math.random() - 0.5));
    setSelected(null);
    setFeedback("");
  };

  const handleAnswer = (answer: string) => {
    setSelected(answer);
    if (question && answer === question.capital) {
      setScore((s) => s + 1);
      setFeedback("Correct!");
    } else {
      setFeedback(`Wrong! The correct answer is ${question?.capital}.`);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Match the Capital</CardTitle>
      </CardHeader>
      <CardContent>
        {question && (
          <div className="mb-4">
            <p className="text-lg font-medium">
              What is the capital of <span className="font-semibold">{question.country}</span>?
            </p>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          {options.map((opt) => (
            <Button
              key={opt}
              variant={selected === opt ? "secondary" : "outline"}
              onClick={() => handleAnswer(opt)}
              disabled={!!selected}
            >
              {opt}
            </Button>
          ))}
        </div>
        {feedback && <p className="mt-4">{feedback}</p>}
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <span>Score: {score}</span>
        <Button onClick={loadNewQuestion} variant="outline">
          Next
        </Button>
      </CardFooter>
    </Card>
  );
}
