
import { Link } from "react-router-dom";

interface DoctorCardProps {
  id: string;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
}

export default function DoctorCard(props: DoctorCardProps) {
  return (
    <Link to={`/doctor/${props.id}`} className="card">
      <img src={props.image} alt={props.name} />
      <h2>{props.name}</h2>
      <p>{props.specialization}</p>
      <p className={`status ${props.available ? "available" : "unavailable"}`}>
        {props.available ? "Available" : "Unavailable"}
      </p>
    </Link>
  );
}
