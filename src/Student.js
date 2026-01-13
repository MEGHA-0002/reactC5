import { useParams } from "react-router-dom";

function Student() {
  const { name } = useParams();

  return (
    <h1>Welcome, {name}!</h1>
  );
}

export default Student;
