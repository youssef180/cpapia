import axios from "axios";
import { useEffect, useState } from "react";

const UserList = () => {
	const [users, setUsers] = useState([]);

	useEffect(() => {
		axios
			.get("https://jsonplaceholder.typicode.com/users")
			.then((res) => setUsers(res.data));
	}, []);

	// Inline Styles Object
	const styles = {
		container: {
			padding: "40px",
			backgroundColor: "#f4f7f6",
			minHeight: "100vh",
			fontFamily: "sans-serif",
		},
		header: {
			textAlign: "center",
			color: "#333",
			textTransform: "uppercase",
			letterSpacing: "2px",
			marginBottom: "30px",
		},
		listWrapper: {
			display: "flex",
			flexWrap: "wrap",
			gap: "20px",
			justifyContent: "center",
		},
		card: {
			backgroundColor: "#fff",
			borderRadius: "12px",
			padding: "20px",
			width: "250px",
			boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
			textAlign: "center",
			border: "1px solid #eee",
		},
		avatar: {
			width: "50px",
			height: "50px",
			backgroundColor: "#007bff",
			color: "white",
			borderRadius: "50%",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			margin: "0 auto 15px",
			fontSize: "20px",
			fontWeight: "bold",
		},
		name: {
			margin: "10px 0 5px 0",
			fontSize: "1.2rem",
			color: "#222",
		},
		email: {
			color: "#666",
			fontSize: "0.9rem",
			wordBreak: "break-word",
		},
	};

	return (
		<div style={styles.container}>
			<h1 style={styles.header}>User Directory</h1>
			<div style={styles.listWrapper}>
				{users.map((el, i, t) => (
					<div key={el.id} style={styles.card}>
						<div style={styles.avatar}>{el.name.charAt(0)}</div>
						<h3 style={styles.name}>{el.name}</h3>
						<p style={styles.email}>{el.email}</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default UserList;
