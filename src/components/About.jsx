import { 
  FaUserShield, 
  FaLock, 
  FaHandsHelping 
} from "react-icons/fa";


function About() {
  return (
    <>
    <div className="container mt-4">

      <div className="card p-4 shadow">

        <h3 className="text-primary">About Crime Catch</h3>

        <p className="mt-3">
          Crime Catch ek web-based platform hai jahan users anonymously
          crime report kar sakte hain.
        </p>

        <p>
          Is project ka main goal logo ko safe environment provide karna hai
          jahan wo bina dare apni complaint submit kar sakte hain.
        </p>

         <div className="row text-center mt-5">
         
                 {/* Card 1 */}
                 <div className="col-md-4 mt-3">
                   <div className="card p-4 shadow feature-card">
                     <FaLock size={40} className="text-primary mb-2" />
                     <h5>Anonymous Reporting</h5>
                     <p className="text-muted">
                       No personal details required.
                     </p>
                   </div>
                 </div>
         
                 {/* Card 2 */}
                 <div className="col-md-4 mt-3">
                   <div className="card p-4 shadow feature-card">
                     <FaUserShield size={40} className="text-primary mb-2" />
                     <h5>Secure Platform</h5>
                     <p className="text-muted">
                       Data is stored safely.
                     </p>
                   </div>
                 </div>
         
             
                 
                 <div className="col-md-4 mt-4">
                   <div className="card p-4 shadow feature-card">
                     <FaHandsHelping size={40} className="text-danger mb-2" />
                     <h5>Community Support</h5>
                     <p className="text-muted">
                       Help people stay safe.
                     </p>
                   </div>
                 </div>
         
               </div>

      </div>

    </div>
     <footer className="py-3 my-4">
        <ul className="nav justify-content-center border-bottom pb-3 mb-3">

       
        </ul>
        <p className="text-center text-body-secondary">© 2025 Company, Inc</p>
      </footer>
      </>
  );
}

export default About;
