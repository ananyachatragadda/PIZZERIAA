import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BuildPizza = () => {
    const [totalCost, setTotalCost] = useState(0);
    const [arr, setArr] = useState({});
    const [ingredients, setIngredients] = useState([]);
    const navigate = useNavigate();

    // 🔒 Redirect if not logged in
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert("Please login to access this page.");
            navigate('/login');
        }
    }, [navigate]);

    const fetchIngredients = async () => {
        try {
            const response = await fetch('http://localhost:4500/ingredients');
            const data = await response.json();
            setIngredients(data);
        } catch (error) {
            console.error("Error fetching ingredients:", error);
        }
    };

    useEffect(() => {
        fetchIngredients();
    }, []);

    const handleCost = (price, id) => {
        if (arr[id]) {
            setTotalCost(x => x - price);
            setArr(x => ({ ...x, [id]: false }));
        } else {
            setTotalCost(x => x + price);
            setArr(x => ({ ...x, [id]: true }));
        }
    };

   




    const handleSubmit = async () => {
        const selectedToppings = ingredients.filter(ing => arr[ing.id]);
    
        if (selectedToppings.length === 0) {
            alert("Please select at least one topping!");
            return;
        }
    
        const customPizza = {
            id: `custom-${Date.now()}`,
            name: "Custom Pizza",
            image: "https://via.placeholder.com/150",
            price: totalCost,
            quantity: 1,
            toppings: selectedToppings.map(t => t.tname)
        };
    
        try {
            const response = await axios.post("http://localhost:4500/addtocart", customPizza);
            alert(`Custom Pizza added to cart! Total ₹${totalCost.toFixed(2)}`);
            console.log("Custom pizza added", response.data);
    
            // 🔀 Redirect to chefs page after successful pizza build
            navigate('/chefs');
        } catch (error) {
            console.error("Error adding custom pizza to cart", error);
        }
    };
    

    return (
        <div style={styles.head}>
            <h1 style={styles.title}>
                Pizzeria now gives you options to build your own pizza. Customize your pizza by choosing ingredients from the list below
            </h1>
            <div style={styles.container}>
                <table style={styles.toppingsTable}>
                    <tbody>
                        {ingredients.map((ing, index) => (
                            <tr key={ing.id} style={{ ...styles.tableRow, ...(index % 2 === 0 ? styles.evenRow : styles.oddRow) }}>
                                <td style={styles.toppingImageContainer}>
                                    <img src={ing.image} alt={ing.tname} style={styles.toppingImage} />
                                </td>
                                <td style={styles.toppingDetails}>
                                    <h2 style={styles.toppingName}>{ing.tname} &nbsp;&nbsp; ₹{ing.price}</h2>
                                </td>
                                <td style={styles.toppingCheckbox}>
                                    <input
                                        type="checkbox"
                                        checked={arr[ing.id] || false}
                                        onChange={() => handleCost(ing.price, ing.id)}
                                    />
                                    <span style={styles.addText}> Add</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <h2 style={styles.totalCost}>Total Cost: ₹{totalCost.toFixed(2)}</h2>
            <button style={styles.orderButton} onClick={handleSubmit}>Build Ur Pizza</button>
        </div>
    );
};

const styles = {
    head: {
        marginTop: '20px',
        textAlign: 'center',
    },
    container: {
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto',
        textAlign: 'center',
    },
    title: {
        fontSize: '1.2em',
        marginBottom: '20px',
        fontWeight: 'bold',
        color: '#333',
    },
    toppingsTable: {
        width: '100%',
        borderCollapse: 'collapse',
        marginBottom: '20px',
        tableLayout: 'fixed',
    },
    evenRow: {
        backgroundColor: '#f9f9f9',
    },
    oddRow: {
        backgroundColor: '#ffffff',
    },
    tableRow: {
        minHeight: '80px',
    },
    toppingImageContainer: {
        padding: '10px',
        textAlign: 'left',
        width: '25%',
    },
    toppingImage: {
        width: '80px',
        height: '80px',
        objectFit: 'cover',
        borderRadius: '50%',
    },
    toppingDetails: {
        textAlign: 'left',
        width: '50%',
    },
    toppingName: {
        margin: '0',
        fontSize: '1.2em',
        color: '#333',
    },
    toppingCheckbox: {
        textAlign: 'center',
        width: '25%',
    },
    addText: {
        color: 'orange',
        marginLeft: '5px',
    },
    totalCost: {
        marginTop: '20px',
        fontSize: '1.5em',
        fontWeight: 'bold',
        color: '#333',
    },
    orderButton: {
        marginTop: '20px',
        padding: '10px 20px',
        fontSize: '1em',
        color: 'orange',
        backgroundColor: 'black',
        border: '2px solid orange',
        borderRadius: '5px',
        cursor: 'pointer',
    },
};

export default BuildPizza;
