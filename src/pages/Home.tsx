
import { useEffect, useState } from "react";
import DoctorCard from "../components/DoctorCard";
import SearchBar from "../components/SearchBar";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
}

export default function Home() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
  const cached = localStorage.getItem("doctors");
  if (cached) {
    setDoctors(JSON.parse(cached));
  } else {
    fetch("/doctors.json")
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data);
        localStorage.setItem("doctors", JSON.stringify(data));
      });
  }
}, []);



  const filtered = doctors.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <div className="container">
    <h1 className="header">Find a Doctor</h1>
    <SearchBar search={search} setSearch={setSearch} />
    <div className="card-grid">
      {filtered.map(doctor => (
        <DoctorCard key={doctor.id} {...doctor} />
      ))}
    </div>
  </div>
);

}
