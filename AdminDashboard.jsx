import { useEffect, useState } from 'react';
import { api } from '../services/api';


export default function AdminDashboard() {
const [exams, setExams] = useState([]);


useEffect(() => {
api.get('/exams').then(res => setExams(res.data));
}, []);


return (
<div className="p-6">
<h1 className="text-2xl font-bold">Admin Dashboard</h1>
<table className="table-auto w-full">
<thead><tr><th>Exam</th><th>Time</th></tr></thead>
<tbody>
{exams.map(e => (
<tr key={e._id}><td>{e.title}</td><td>{e.totalTime}</td></tr>
))}
</tbody>
</table>
<a href="http://localhost:5000/api/reports/csv">Download Report</a>
</div>
);
}