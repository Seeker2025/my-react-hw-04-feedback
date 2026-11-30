import  { useEffect, useState } from 'react';

import { PhonebookItem  } from './Phonebook.styled';
import { FindForm       } from '../FindContact/FindContact';
import { ContactBl      } from '../ContactBlock/ContactBlock';
import { FormSub        } from '../AddContact/AddContact';

import { nanoid         } from "nanoid";

export const Phonebook = () =>{
    // state = {
    // contacts: [
    //     {id: 'id-1', name: 'Rosie Simpson',  number: '459-12-56'},
    //     {id: 'id-2', name: 'Hermione Kline', number: '443-89-12'},
    //     {id: 'id-3', name: 'Eden Clements',  number: '645-17-79'},
    //     {id: 'id-4', name: 'Annie Copeland', number: '227-91-26'},
    //           ],
    // filter: '',
    // name: '',
    // number: '',
    //         }
    const [ arr, setArr ] = useState(() =>{

        const todos = localStorage.getItem('con')   ;

    if (todos) {
        return JSON.parse(todos);
    }
        return  [
            {id: 'id-1', name: 'Rosie Simpson',  number: '459-12-56'},
            {id: 'id-2', name: 'Hermione Kline', number: '443-89-12'},
            {id: 'id-3', name: 'Eden Clements',  number: '645-17-79'},
            {id: 'id-4', name: 'Annie Copeland', number: '227-91-26'},
                ]
        });

    const [ obj, setObj ] = useState({ name: '', number: ''});
    
    const [filter, setFilter] = useState('');

    // componentDidMount(){
    // const todos = localStorage.getItem('con');
    // const parsedTodos = JSON.parse(todos);

    // if(parsedTodos){
    //     this.setState({contacts: parsedTodos })
    //   }
    // }   

    // useEffect(()=> {
    //     const todos = localStorage.getItem('con');
    //     // const parsedTodos = JSON.parse(todos);
    //     if(todos){
    //     setArr(JSON.parse(todos));
    //              }
    //     }, []);

    useEffect(() => {
        localStorage.setItem('con', JSON.stringify(arr));
        }, [arr]);    

//     componentDidUpdate( prevState ){
//     if(this.state.contacts !== prevState.contact);
//     localStorage.setItem('con', JSON.stringify(this.state.contacts));
//     }  


    const handleChangeFilter = e => {
    setFilter(e.currentTarget.value);
    };  

    const toFilter = () => {
        return arr.filter(contact =>
            contact.name
                .toLowerCase()
                .includes(filter.toLowerCase())
        );
    }     

    const toDelete = id => {
        setArr(prevState => 
            prevState.filter(
                itm => itm.id !== id
            )
    );
}

    const handleChange = e =>{
        const { name, value } = e.currentTarget;
        console.log(name);
        console.log(value);
        // console.log(name==='filter');
        // console.log(typeof(filter));
        // console.log('filter', filter);
        
        const flag = arr.some(itm => itm.name === value);
        if(flag && name !== 'filter'){
            alert(`${value} is already in contacts.`);
            return
        } 
        setObj(prev => ({...prev, [name]: value }));
    };

        const handleSubmit = e =>{
            e.preventDefault();

            if (!obj.name.trim() || !obj.number.trim()) {
            alert('Please fill in all fields.');
            return;
            }

        const newContact = {
            id: nanoid(),
            name: obj.name,
            number: obj.number
        };
        
        setArr(prevState => [
            ...prevState, newContact
        ])

        setObj({ name: '', number: ''})
        }

        const filteredCont = toFilter();
        return(

            <PhonebookItem>
               
                        <FormSub 
                        onSubmit = {handleSubmit}
                        handle =   {handleChange}
                        valName =  {obj.name}
                        valNumb =  {obj.number}
                        />

                        <FindForm
                        handle = {handleChangeFilter}
                        valFiltr={filter}
                        /> 
   
                        <ContactBl 
                        filtered={filteredCont}
                        toDelete ={toDelete}
                        />

            </PhonebookItem>
             
        );
    }
