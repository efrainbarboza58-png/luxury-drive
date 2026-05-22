
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase';

export const createRentRequest = async (
  cliente:string,
  carro:string,
  horas:number,
  dias:number,
  total:number,
  ine:string,
  licencia:string
) => {

  await addDoc(collection(db,'rent_requests'),{
    cliente,
    carro,
    horas,
    dias,
    total,
    ine,
    licencia,
    estado:'Pendiente',
    fecha:new Date()
  });

  await addDoc(collection(db,'notifications'),{
    mensaje:`${cliente} quiere rentar ${carro}`,
    leida:false,
    fecha:new Date()
  });

};
