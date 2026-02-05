import React, { useEffect, useState } from 'react';
// import { getQuestions, getOptions, submitResponse } from '../services/SelfDiscoveryService';
// // import { useAuth } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
import '../styles/SelfDiscovery.css';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Login.css';
import '../styles/App.css';
import { predictTreatment } from '../services/TreatmentMLService';
import { getFeatures } from '../services/TreatmentMLService';
import { healthCheck } from '../services/TreatmentMLService';


export default function TreatmentQuestionnaire() {
  
  const navigate = useNavigate();
  const questions = [
    ["Gender",["Male","Female"]],
    ["Country",["United States","United Kingdom","Belgium","New Zealand","Netherlands","Ireland","Sweden","Canada","Australia","South Africa","Philippines","Brazil","Germany","Moldova","Switzerland","Denmark","France","Finland","Nigeria","Israel","Georgia","Italy","Bosnia and Herzegovina","Costa Rica","Singapore","Greece","Croatia","India","Thailand","Russia","Poland","Mexico","Portugal","Colombia","Czech Republic"]],
    ["Occupation",["Housewife","Business","Student","Others","Corporate"]],
    ["self_employed",["No","Yes"]],
    ["family_history",["No","Yes"]],
    ["Days_Indoors",["More than 2 months","Go out Every day","15-30 days","31-60 days","1-14 days"]],
    ["Growing_Stress",["No","Yes","Maybe"]],
    ["Changes_Habits",["Yes","Maybe","No"]],
    ["Mental_Health_History",["Yes","No","Maybe"]],
    ["Mood_Swings",["Medium","High","Low"]],
    ["Coping_Struggles",["No","Yes"]],
    ["Work_Interest",["Maybe","Yes","No"]],
    ["Social_Weakness",["Maybe","No","Yes"]],
    ["care_options",["No","Not sure","Yes"]]
  ];

  let quests = [];

  useEffect(() => {
    const retrieveFeatureData = async () => {
        const featureResponse  = await getFeatures();
        let qs = [];

        Object.keys(featureResponse.data).forEach(k => {
          let featureList = [];
          featureList.push(k);
          featureList.push(Array.from(featureResponse.data[k]));
          //console.log(featureList);
          quests.push(featureList);
          //document.getElementById("c").innerHTML = JSON.stringify(questions);
        });

        //questions = Array.from(questions)
        //return qs;
    };
    retrieveFeatureData();
  }, [quests]);

  // const questions = retrieveFeatureData().then();

  // const questions_col = questions.map(q)[0]

  const [answers, setAnswers] = useState({});


  const handleSubmit = async () => {
    const userId = "1"; // You can fetch this from token/user context later
    const response  = await predictTreatment(answers);
    console.log("Response:", response.data);
    
    if (response.data.prediction == 1) {
      document.getElementById("greeting").innerHTML = "Hey!"
      document.getElementById("text").innerHTML = "It's likely you will need to receive treatment for mental health in the future. Discover more about mental health and yourself by registering.";
    }
    if (response.data.prediction == 0) {
      document.getElementById("greeting").innerHTML = "Hey, you're doing great!"
      document.getElementById("text").innerHTML = "Your risk of needing mental health treatment in the future is on the lower side. If you're interested in learning more about mental health feel free to register.";
    }
  };

  
    const checkHealth = async () => {
        const healthResponse  = await healthCheck();
        console.log("Health Check:", healthResponse.data.status);

        if (healthResponse.data.status !== "OK") {
          console.log("ML Service Unavailable. Redirecting to login for redacted mode.");
          navigate('/login');
        }
    };

    checkHealth();


          return (
              <div className="container mt-4">
                <h2>Treatment ML - Treatment Questionaire</h2>
                <div className='columns-2'>
                {questions.map((q) => (
                  <div className="card my-3">
                  <div className="card-body">
                      <h5>{q[0]}</h5>
                      <div className="columns-3">
                      {q[1].map((opt) => (
                      <div className="form-check">
                          <input
                          className="form-check-input"
                          type="radio"
                          name={`question-${q[0]}`}
                          value={opt}
                          onChange = {e => setAnswers({ ...answers, [q[0]]: e.target.value })}
                          />
                          <label className="form-check-label">{opt}</label>
                      </div>
                      ))}
                    </div>
                  </div>
                  </div>
                ))}
                </div>
                <p></p>
                <p></p>
                <button className="btn btn-success" onClick={handleSubmit}>
                  Submit
                </button>
                  <div className="card my-3">
                  <div className="card-body" id="result">
                    <h5 id="greeting" ></h5>
                    <p id="text" ></p>
                    <p><Link to="/register"> Register here!</Link></p>
                  </div>
                  </div>
              </div>
          );
}
