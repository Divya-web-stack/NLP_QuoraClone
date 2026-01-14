import React from 'react';
import { AiOutlineUp, AiOutlineDown } from 'react-icons/ai'; // From react-icons
import './QuestionCard.css';

function QuestionCard({ question }) {
  return (
    <div className="question-card">
      <div className="question-votes">
        <AiOutlineUp className="vote-icon" />
        <span>{question.upvotes}</span>
        <AiOutlineDown className="vote-icon" />
      </div>
      <div className="question-content">
        <h4>{question.title}</h4>
        <p>{question.description}</p>
        <div className="question-meta">
          <span>Asked by {question.author}</span>
          <span>{question.answers} answers</span>
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;