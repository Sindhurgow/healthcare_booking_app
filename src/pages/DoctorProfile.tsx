
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import BookForm from "../components/BookForm";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
  bio: string;
}

export default function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
  const cached = localStorage.getItem("doctors");
  if (cached) {
    const list = JSON.parse(cached);
    const match = list.find((d: Doctor) => d.id === id);
    setDoctor(match);
  } else {
    fetch("/doctors.json")
      .then((res) => res.json())
      .then((data) => {
        localStorage.setItem("doctors", JSON.stringify(data));
        const match = data.find((d: Doctor) => d.id === id);
        setDoctor(match);
      });
  }
}, [id]);


  if (!doctor) {
  return <div aria-label="Loading doctor profile" className="loader"></div>;
}


  return (
    <div className="container">
      <img src={doctor.image} alt={doctor.name} className="profile-pic" />
      <h2>{doctor.name}</h2>
      <p>{doctor.specialization}</p>
      <p>{doctor.bio}</p>
      {doctor.available ? <BookForm doctor={doctor} /> : <p>Doctor is unavailable</p>}
    </div>
  );
}
