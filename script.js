// const { json } = require("express");

const visitorForm = document.getElementById("visitorForm")

let visitors = JSON.parse(localStorage.getItem("visitors")) || [];

const visitorsList = document.getElementById("visitorsList");

const insideVisitorsList = document.getElementById("insideVisitorsList");

const totalVisitorsCount = document.getElementById("totalVisitors");

const currentlyInsideCount = document.getElementById("currentlyInside");

const todayEntriesCount = document.getElementById("todayEntries");

const todayExitsCount = document.getElementById("todayExits");

const historyList = document.getElementById("historyList");





function displayVisitors() {

    visitorsList.innerHTML = "";

    visitors.forEach((visitor) => {

       visitorsList.innerHTML += `

            <div class = "visitor-card">

                 <h3> ${visitor.name} </h3>
                 <p> Mobile: ${visitor.mobile} </p>
                 <p> Flat: ${visitor.flat} </p>
                 <p> Purpose: ${visitor.purpose} </p>

            </div>

       `;
    
    });


    insideVisitorsList.innerHTML = "";


    const insideVisitors = visitors.filter((visitor) => {

         return visitor.status === "Inside";

    })

    
    insideVisitors.forEach((visitor) => {


        insideVisitorsList.innerHTML += `

            <div class = "visitor-card">

                 <h3> ${visitor.name} </h3>
                 <p> Mobile: ${visitor.mobile} </p>
                 <p> Flat: ${visitor.flat} </p>
                 <p> Purpose: ${visitor.purpose} </p>

                 <button class = "checkout-btn" data-id = "${visitor.id}"> 

                 Check Out 
                 
                 </button>

            </div>
        
        `;

    });


}


function displayHistory() {

    historyList.innerHTML = "";

    visitors.forEach((visitor) => {


        historyList.innerHTML += `

            <div class = "visitor-card">

                 <h3> ${visitor.name} </h3>
                 <p> Mobile: ${visitor.mobile} </p>
                 <p> Flat: ${visitor.flat} </p>
                 <p> Purpose: ${visitor.purpose} </p>
                 <p> Check-in: ${visitor.checkInDate || "N/A"} </p>
                 <p> Check-out: ${visitor.checkOutDate || "Not Checked out"} </p>
                 <p> Status: ${visitor.status} </p>
                 

                 
            </div>
        `;
    });
    
}

displayHistory()






visitorForm.addEventListener("submit", (Event) => {

    Event.preventDefault();


    const name = document.getElementById("visitorName").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const flat = document.getElementById("flatNumber").value.trim();
    const purpose = document.getElementById("purpose").value;


    if(mobile.length !== 10) {

        alert("Please enter valid 10 digit mobile number");

        return;
    }


    const visitor = {

        id: Date.now(),
        name: name,
        mobile: mobile,
        flat: flat,
        purpose: purpose,
        status: "Inside",
        checkInDate: new Date().toDateString(),
        checkOutDate: null


    }

    visitors.push(visitor);

    localStorage.setItem("visitors" , JSON.stringify(visitors));

    displayVisitors();

    updateDashbord();

    visitorForm.reset();

    alert("Visitor Registered Successfully");


    

} )


displayVisitors();


insideVisitorsList.addEventListener("click" , (event) => {

    if(event.target.classList.contains("checkout-btn")) {

        const visitorId = Number(event.target.dataset.id);

        const selectedVisitor = visitors.find((visitor) => {

            return visitor.id === visitorId;

        });

        selectedVisitor.status = "Checked Out";

        selectedVisitor.checkOutDate = new Date().toDateString();

        localStorage.setItem("visitors" , JSON.stringify(visitors));

        

        updateDashbord();


        insideVisitorsList.innerHTML = "";


        const updatedInsideVisitors = visitors.filter((visitor) => {

            return visitor.status === "Inside";

        });


        updatedInsideVisitors.forEach((visitor) => {


            insideVisitorsList.innerHTML += `

               <div class = "visitor-card">

                   <h3> ${visitor.name} </h3>
                   <p> Mobile: ${visitor.mobile} </p>
                   <p> Flat: ${visitor.flat} </p>
                   <p> Purpose: ${visitor.purpose} </p>

                   <button class = "checkout-btn" data-id = "${visitor.id}"> 

                   Check Out 
                 
                   </button>

               </div>
            `; 
        });

        console.log(selectedVisitor);
        

    };

});


function updateDashbord() {

    totalVisitorsCount.textContent = visitors.length;

    const insideCount = visitors.filter((visitor) => {

        return visitor.status === "Inside";

    }).length;


    currentlyInsideCount.textContent = insideCount;


    const today = new Date().toDateString()

    console.log("Today's Date: " + today);

    console.log("Visitor Check-in dates:" , 

        visitors.map((visitor) => visitor.checkInDate)
    );
    
    

    const todayEntries = visitors.filter((visitor) => {

        return visitor.checkInDate === today;

    }).length;

    const todayExits = visitors.filter((visitor) => {

        return visitor.checkOutDate === today;
    }).length;


    todayEntriesCount.textContent = todayEntries;

    todayExitsCount.textContent = todayExits;

}


updateDashbord();


