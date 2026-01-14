import React from 'react';
import QuestionCard from './QuestionCard';
import './MainFeed.css';

function MainFeed() {
  // Mock data - replace with API fetch later
  const questions = [
    {
      id: 1,
      title: 'What is React?',
      description: 'A JavaScript library for building user interfaces.',
      author: 'User1',
      upvotes: 42,
      answers: 5,
    },
    {
      id: 2,
      title: 'How does Git work?',
      description: 'Version control system for tracking changes.',
      author: 'User2',
      upvotes: 28,
      answers: 3,
    },
  ];

  return (
    <div className="main-feed">
      <h2>Top Questions</h2>
      {questions.map((q) => (
        <QuestionCard key={q.id} question={q} />
      ))}
    </div>
  );
}

export default MainFeed;