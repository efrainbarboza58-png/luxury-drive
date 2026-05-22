
import {
  addDoc,
  collection,
  updateDoc,
  doc
} from 'firebase/firestore';

import { db } from '../firebase';

export const addCar = async (
  modelo:string,
  precioHora:number,
  precioDia:number,
  imagen:string
) => {

  return await addDoc(collection(db,'cars'),{
    modelo,
    precioHora,
    precioDia,
    imagen,
    estado:'Disponible'
  });

};

export const rentCar = async (id:string) => {

  await updateDoc(doc(db,'cars',id),{
    estado:'Rentado'
  });

};
