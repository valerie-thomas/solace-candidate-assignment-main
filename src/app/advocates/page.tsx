"use client";

import { useEffect, useState } from "react";
import { Advocate } from "../../db/schema";
import './styles.css';

export default function Home() {
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchAdvocates = (query: string) => {
    const url = `/api/advocates${query ? `?query=${encodeURIComponent(query)}` : ''}`;
    fetch(url).then((response) => {
      response.json().then((jsonResponse) => {
        setFilteredAdvocates(jsonResponse.data);
      }); 
    });
  };
  
  useEffect(() => {
    fetchAdvocates(searchTerm);
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.currentTarget.value;
    setSearchTerm(newSearchTerm);

    fetchAdvocates(newSearchTerm);
  };

  const onReset = () => {
    setSearchTerm('');
    fetchAdvocates(searchTerm);
  };

  return (
    <main>
      <div className="pageHeader">
        <img src="assets/Solace Logo (White).svg" className="headerText" alt="Solace"/>
        <h1 className="headerText">Advocates</h1>
      </div>
      <div style={{ margin: "24px" }}>
        <div className="shadow-lg rounded-md px-10 py-5 border">
          <p className="text-gray-700 font-medium text-xl">Search</p>
          <div>
            <span className="text-gray-700 mr-2"> Searching for:</span>
            <input className="rounded-md border border-black" value={searchTerm} onChange={onChange} />
            <br/>
            <button className="text-white bg-emerald-900 font-medium rounded-md my-3 px-3 py-1" onClick={onReset}>Reset</button>
          </div>
        </div>
        <table className="w-full shadow-xl p-10 mt-10 rounded-md overflow-hidden">
          <thead className="text-white bg-yellow-500 font-medium">
            <tr>
              <th className="rounded-tl-md font-medium">First Name</th>
              <th className="font-medium">Last Name</th>
              <th className="font-medium">City</th>
              <th className="font-medium">Degree</th>
              <th className="font-medium">Specialties</th>
              <th className="font-medium">Years of Experience</th>
              <th className="rounded-tr-md font-medium">Phone Number</th>
            </tr>
          </thead>
          <tbody>
            {filteredAdvocates.map((advocate) => {
              return (
                <tr key={`${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`}
                  className="border border-gray-300 rounded-md border-separate">
                  <td className="text-center border-l border-y">{advocate.firstName}</td>
                  <td className="text-center border-y">{advocate.lastName}</td>
                  <td className="text-center border-y">{advocate.city}</td>
                  <td className="text-center border-y">{advocate.degree}</td>
                  <td className="pl-10 py-10 border-y">
                    <div>
                    {advocate.specialties.sort().map((s) => (
                      <p key={s}>{s}</p>
                    ))}
                    </div>
                  </td>
                  <td className="text-center border-y">{advocate.yearsOfExperience}</td>
                  <td className="text-center border-r border-y">{advocate.phoneNumber}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
