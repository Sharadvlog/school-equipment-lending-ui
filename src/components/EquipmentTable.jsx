// import React, { createContext, useState, useContext } from "react";

// const EquipmentContext = createContext();
// export const useEquipment = () => useContext(EquipmentContext);

// export const EquipmentProvider = ({ children }) => {
//   const [equipment, setEquipment] = useState([
//     { id: 1, name: "DSLR Camera", category: "Electronics", condition: "Good", qty: 3, available: 2 },
//     { id: 2, name: "Football Kit", category: "Sports", condition: "Excellent", qty: 5, available: 5 },
//   ]);

//   const addItem = (item) => setEquipment([...equipment, { ...item, id: Date.now() }]);
//   const deleteItem = (id) => setEquipment(equipment.filter(i => i.id !== id));
//   const updateItem = (updated) => setEquipment(equipment.map(i => (i.id === updated.id ? updated : i)));

//   return (
//     <EquipmentContext.Provider value={{ equipment, addItem, deleteItem, updateItem }}>
//       {children}
//     </EquipmentContext.Provider>
//   );
// };
