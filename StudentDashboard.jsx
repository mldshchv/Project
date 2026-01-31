import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function StudentDashboard() {
const [exams, setExams] = useState([]);

useEffect(() => {
api.get('/exams').then(res => setExams(res.data));
}, []);


return (
<div>
<h2>Available Exams</h2>
{exams.map(e => (
<div key={e._id}>
{e.title} <button>Start</button>
</div>
))}
</div>
);
}