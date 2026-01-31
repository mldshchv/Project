import { useEffect, useState } from 'react';
import { api } from '../services/api';


export default function ExamPage({ examId }) {
const [questions, setQuestions] = useState([]);
const [qIndex, setQIndex] = useState(0);
const [answers, setAnswers] = useState([]);
const [overallTime, setOverallTime] = useState(0);
const [qTime, setQTime] = useState(0);


useEffect(() => {
api.get(`/exams/${examId}/questions`).then(res => {
setQuestions(res.data);
setOverallTime(60 * res.data.length);
setQTime(res.data[0].timeLimit);
});
}, []);


useEffect(() => {
const overall = setInterval(() => setOverallTime(t => t - 1), 1000);
const perQ = setInterval(() => setQTime(t => t - 1), 1000);
if (qTime === 0) nextQuestion();
if (overallTime === 0) submitExam();
return () => { clearInterval(overall); clearInterval(perQ); };
}, [qTime, overallTime]);


const nextQuestion = () => {
if (qIndex < questions.length - 1) {
setQIndex(qIndex + 1);
setQTime(questions[qIndex + 1].timeLimit);
}
};


const submitExam = async () => {
await api.post(`/exams/${examId}/submit`, { answers });
alert('Exam submitted');
};


return (
<div>
<h3>Overall Time: {overallTime}s</h3>
<h4>Question Time: {qTime}s</h4>
<p>{questions[qIndex]?.question}</p>
</div>
);
}