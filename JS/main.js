var image = document.getElementById("photoUpload");
var fullName = document.getElementById("fullName"); // from form application
var phoneNumber = document.getElementById("phoneNumber"); // from form application
var emailAddress = document.getElementById("emailAddress"); // from form application
var Address = document.getElementById("Address"); // from form application
var Group = document.getElementById("Group"); // from form application
var notes = document.getElementById("notes"); // from form application
var favBtn = document.getElementById("fav"); // from form application
var emergBtn = document.getElementById("emerg"); // from form application
var saveBtn = document.getElementById("saveBtn"); // from form application
var form = document.querySelector("form"); // from form application
var contactModal = document.getElementById("contactModal"); // form application itself
var cards = []; // array which display main section of body
var card = {}; // one object of crads array which collect the data from form
var displayedCard = document.getElementById("displayedCard"); // the section will display cards in html
var favSection = document.getElementById("favSection"); // the sidebar-section will display fav items in html
var emergSection = document.getElementById("emergSection"); // the sidebar-section will display emerg items in html
var favlogs = []; // array which display fav sidebar-section of body
var emerglogs = []; // array which display emerg sidebar-section of body
var searchBar = document.getElementById("searchBar"); // search bar
var addContact = document.getElementById("addContact"); // add contact button
var invalid_name = document.querySelector(".invalid-name"); // paragraph show if name is invaild
var invalid_phone = document.querySelector(".invalid-phone"); // paragraph show if phone is invaild
var total_contacts = document.querySelector(".total-contacts"); // span show total of cards
var total_fav = document.querySelector(".total-fav"); // span show total of favorites
var total_emerg = document.querySelector(".total-emerg"); // span show total of emergency
var updateBtnForm = document.getElementById("updateBtn"); // updateed button in form
var updatedCardIndex = ""; // get of card checked to use in favCheked or emergCheked to display none or not
var form_image_upload = document.getElementById("form-image-upload"); // get image of form
var image_uploaded = ""; // to reset store src of image and can reset to "" value
var default_image_icon_form = document.querySelector(
  ".default-image-icon-form"
); // default icon form

/****************************  Notice  ************************* */
//1) you should put diffrent numbers when adding new contact to put in quick access due to quick access don't repeat same number where it enhanced by regex
//2) comparing by phoneNumber only due it unique
/****************************  Notice  ************************* */

/**************** onReload *************************/
cardsGetFromLocalStorage(); // get all objects of cards
favLogGetFromLocalStorage(); // get all objects of favlogs
emergLogGetFromLocalStorage(); // get all objects of emerglogs
displayCards(); // display all cards when reload where get from for-loop iterate on cards array if exist or array != null
displayFavLog(); // display all favlogs when reload where get from for-loop iterate on favlogs array if exist or array != null
displayEmergLog(); // display all emergelogs when reload where get from for-loop iterate on favlogs array if exist or array != null
displayNumbersOfContacts(); // function that show totals of added contacts
displayNumbersOfFavorites(); // function that show totals of added Favorites
displayNumbersOfEmergancy(); // function that show totals of added Emergancy
/**************** onReload *************************/

/****************** Start Form *********************/
image.addEventListener("change", uploadImageToFormIcon);
addContact.addEventListener("click", validation); // call validation when click on add contact
favBtn.addEventListener("click", checkAbility); // toggle "checked" attribute work when click on fav button in card in body of browser where check if checked attribute exist or not and put it or remove it
emergBtn.addEventListener("click", checkAbility); // toggle "checked" attribute work when click on emerg button in card in body of browser where check if checked attribute exist or not and put it or remove it

saveBtn.addEventListener("click", function () {
  if (!validation().nameValidation) {
    // validation() return object with two function, any method of them return true or false where if return false the result is !false where will get in scope and excute the code
    if (fullName.value.trim() === "") {
      alert_Error_MissingName();
      return;
    }
    alert_Error_InvalidName();
    return;
  } // if logic is if validation-name false will show alert and return, so the code after return will stop and doesn't executed

  if (!validation().phoneValidation) {
    if (phoneNumber.value.trim() === "") {
      alert_Error_MissingPhone();
      return;
    }
    alert_Error_InvalidPhone();
    return;
  } // if logic is if validation-phone false will show alert and return, so the code after return will stop and doesn't executed

  for (var i = 0; i < cards.length; i++) {
    // for loop in cards array to get if number where added new is match with previous added contact number, that will show a duplicate alert erorr with the name of number saved
    if (
      phoneNumber.value.trim() === cards[i].phoneNumber ||
      phoneNumber.value.trim() === `+2${cards[i].phoneNumber}`
    ) {
      // if number match previous number added (OR) the user added a match number with "+2" in input, then get the number without "+2" and compare if exist will show error alert duplicate number with the name of number saved
      alert_Error_DuplicatePhone(i); // i is index of card get into  alert_Error_DuplicatePhone() as arrgument to compare the phone number of index of cards to last user added number
      return;
    }
  } // for-loop for compare number will add with previous number added

  collectData(); // collect data from form and put in array called cards where save in local storage
  alert_Added_successfully(); // function that show alert success when form is validated to add card
  cardsToLocalStorage(); // save array named cards to local storage

  //*************** form reset from bootstrap from chatgpt **************
  var modalInstance = bootstrap.Modal.getOrCreateInstance(contactModal);
  modalInstance.hide();
  form.reset();
  image.value = "";
  default_image_icon_form.classList.remove("d-none");
  form_image_upload.classList.add("d-none");
  form_image_upload.src = ``;
  //*************** form reset from bootstrap from chatgpt **************

  //************** reset check ability buttons ************
  favBtn.removeAttribute("checked");
  emergBtn.removeAttribute("checked");
  //************** reset check ability buttons ************

  //************** display functions ************
  displayFavLog(); // display fav items in fav quick access
  displayEmergLog(); // display fav items in emerg quick access
  // display cards below as   let favAndEmergIcon = displayCards()
  //************** display functions ************

  let favAndEmergIcon = displayCards(); // call displayCards() when click on save btn in form and save the return from displayCards()
  var lastfavBtnBoolean = cards[cards.length - 1].favBtn; // favBtn value in lastcard added
  var lastEmergBtnBoolean = cards[cards.length - 1].emergBtn; // emergBtn value in lastcard added
  var lastIndexOfCard = cards.length - 1; // last index of cards array
  var lastOfCards = cards[cards.length - 1]; // last object of cards array
  let favIcon = favAndEmergIcon.favIcon; // return nodelist of fav icons where can loop on it
  let emergIcon = favAndEmergIcon.emergIcon; // return nodelist of emergs icons where can loop on it

  add_remove_checkedIcon_card_form(
    favIcon,
    lastfavBtnBoolean,
    lastIndexOfCard,
    lastOfCards,
    emergIcon,
    lastEmergBtnBoolean
  ); // function that add fav and emerg icon on card when i checked it in form when entering data
  displayNumbersOfContacts(); // function that show totals of added contacts
  // cards[cards.length].image = `images/avatar-1.jpg`; //reset image value
}); // save button after fill form

updateBtnForm.addEventListener("click", showUpdatedData); // data updated to display in browser
/****************** End Form *********************/

/****************** Start Search bar *********************/
searchBar.addEventListener("input", searchByName); // search by using name or pgone or email
/****************** End Search bar *********************/

/********************************* Start Functions ***************************************************************/
function cardsGetFromLocalStorage() {
  if (localStorage.getItem("cards") !== null) {
    cards = JSON.parse(localStorage.getItem("cards"));
    displayCards();
  }
} // get array named cards from local storage

function favLogGetFromLocalStorage() {
  if (localStorage.getItem("favlogs") !== null) {
    favlogs = JSON.parse(localStorage.getItem("favlogs"));
    displayFavLog();
  }
} // get array named favlogs from local storage

function emergLogGetFromLocalStorage() {
  if (localStorage.getItem("emerglogs") !== null) {
    emerglogs = JSON.parse(localStorage.getItem("emerglogs"));
    displayEmergLog();
  }
} // get array named emerglogs from local storage

function displayCards() {
  var displayedCard_cartona = "";

  for (var i = 0; i < cards.length; i++) {
    /***************** check of favChecked *********************/
    if (cards[i].favChecked) {
      var d_none = "";
    } else {
      d_none = "d-none";
    }
    /***************** check of favChecked *********************/

    /***************** check of emergeChecked *********************/
    if (cards[i].emergeChecked) {
      var emerg_d_none = "";
    } else {
      emerg_d_none = "d-none";
    }
    /***************** check of emergeChecked *********************/

    /***************** do after checking "if-else" *********************/
    displayedCard_cartona += `   <div class="col-sm-12 col-lg-6" >
              <div
                class="card contact-card border-gray-100 shadow-sm rounded-3 overflow-hidden"
              >
                <div class="card-body p-4">
                  <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="position-relative">
                      <img
                        src="${cards[i].image}"
                        alt="${cards[i].fullName}"
                        class="rounded-4 rounded-xl shadow-sm"
                        style="width: 76px; height: 76px; object-fit: cover"
                      />
                      <div
                        class="d-flex  ${emerg_d_none} avatar-icon-heart avatar-emergency text-white shadow position-absolute"
                      >
                        <i class="fas fa-heart-pulse fa-xs"></i>
                      </div>
                      <div
                        class="d-flex ${d_none} avatar-icon-star avatar-favorite text-white shadow position-absolute"
                      >
                        <i class="fas fa-star fa-xs"></i>
                      </div>
                    </div>
                    <div class="flex-grow-1 min-width">
                      <h5 class="fw-bold mb-1 text-gray-900">
                        ${cards[i].fullName}
                      </h5>
                      <div class="d-flex align-items-center gap-2 text-muted">
                        <div
                          class="icon-bg-blue blue-color rounded d-flex align-items-center justify-content-center"
                          style="width: 32px; height: 32px"
                        >
                          <i class="fas fa-phone text-blue-600 fa-xs"></i>
                        </div>
                        <span class="font-medium">${cards[i].phoneNumber}</span>
                      </div>
                    </div>
                  </div>

                  <div class="row g-3 small text-gray-600 mb-4">
                    <div class="col-12 d-flex align-items-center gap-3">
                      <div
                        class="violet-color icon-bg-violet rounded d-flex align-items-center justify-content-center"
                        style="width: 36px; height: 36px"
                      >
                        <i class="fas fa-envelope text-indigo-600"></i>
                      </div>
                      <span>${cards[i].emailAddress}</span>
                    </div>
                    <div class="col-12 d-flex align-items-center gap-3">
                      <div
                        class="emerald-color icon-bg-emerald rounded d-flex align-items-center justify-content-center"
                        style="width: 36px; height: 36px"
                      >
                        <i class="fas fa-location-dot text-emerald-600"></i>
                      </div>
                      <span>${cards[i].Address}</span>
                    </div>
                  </div>

                  <div class="d-flex flex-wrap gap-2 mb-4">
                    <span class="badge badge-group px-3 py-2 rounded-md"
                      >${cards[i].Group}</span
                    >
                    <span
                      class="d-flex ${emerg_d_none} badge badge-emergency px-3 py-2 rounded-md"
                      ><i class="fas fa-heart-pulse me-1"></i>Emergency</span
                    >
                  </div>

                  <div
                    class="border-top pt-3 d-flex justify-content-between align-items-center"
                  >
                    <div class="d-flex gap-2">
                      <a
                        href="tel:${cards[i].phoneNumber}"
                        class="btn btn-success btn-sm rounded-lg shadow-sm"
                        ><i class="fas fa-phone"></i
                      ></a>
                      <a
                        href="mailto:${cards[i].emailAddress}"
                        class="btn btn-primary btn-sm rounded-lg shadow-sm"
                        ><i class="fas fa-envelope"></i
                      ></a>
                    </div>
                    <div class="d-flex gap-2">
                      <button id="favBtnCard"
                        class="btn btn-warning btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-star"></i>
                      </button>
                      <button id="emergBtnCard"
                        class="btn btn-danger btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-heart-pulse"></i>
                      </button>
                      <button
                        class="updateBtn btn btn-secondary btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-pen"></i>
                      </button>
                      <button class="deleteBtn btn btn-outline-danger btn-sm rounded-lg">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
  }
  displayedCard.innerHTML = displayedCard_cartona;

  /**************** decleared variables from html in js due to they don't exist in real document but get from js not html *************** */
  var favIcon = document.querySelectorAll(".avatar-icon-star"); // icon of star
  var emergIcon = document.querySelectorAll(".avatar-icon-heart"); // icon of heart
  var favBtnCard = document.querySelectorAll("#favBtnCard"); // button of fav
  var emergBtnCard = document.querySelectorAll("#emergBtnCard"); // button of emerg
  var emergSpan = document.querySelectorAll(".badge-emergency"); // span of emergancy
  var updateBtn = document.querySelectorAll(".updateBtn"); // button update contact
  var deleteBtn = document.querySelectorAll(".deleteBtn"); // button delete contact

  add_remove_iconQuickAccess(
    favIcon,
    emergIcon,
    favBtnCard,
    emergBtnCard,
    emergSpan
  ); // add and remove icon of quick access (star, heart)

  /****************** Start update button *********************/
  update(updateBtn); // push button of update carry its index to update function
  /****************** End update button *********************/

  /****************** Start delete button *********************/
  deleted(deleteBtn); // push button of delete carry its index to deleted function
  /****************** End delete button *********************/

  var favAndEmergIcon = {
    favIcon: favIcon,
    emergIcon: emergIcon,
  }; // object will use in return to use it in add_remove_checkedIcon_card_form() function where this function add fav and emerg icon on card when i checked it in form when entering data

  return favAndEmergIcon;
} // display cards

function displayFavLog() {
  var favSection_cartona = "";
  for (var i = 0; i < favlogs.length; i++) {
    favSection_cartona += `   <div
                  class="quickFav d-flex align-items-center gap-3 p-3 bg-amber-50 rounded-xl hover-bg-amber-100 transition mb-2"
                >
                  <img
                    src="${favlogs[i].image}"
                    alt="${favlogs[i].fullName}"
                    class="rounded-3 rounded-lg shadow-sm"
                    style="width: 50px; height: 50px; object-fit: cover"
                  />
                  <div class="flex-grow-1">
                    <h6 class="fw-semibold mb-0">${favlogs[i].fullName}</h6>
                    <small class="text-muted">${favlogs[i].phoneNumber}</small>
                  </div>
                  <a
                    href="tel:${favlogs[i].phoneNumber}"
                    class="btn btn-success rounded-lg"
                    ><i class="fas fa-phone"></i
                  ></a>
                </div> `;
  }

  favSection.innerHTML = favSection_cartona;
  displayNumbersOfFavorites(); // function that show totals of added Favorites
} // display fav items in fav quick access

function displayEmergLog() {
  var emergSection_cartona = "";
  for (var i = 0; i < emerglogs.length; i++) {
    emergSection_cartona += `    <div
                class="quickEmerg d-flex align-items-center gap-3 p-3 bg-rose-50 rounded-xl hover-bg-rose-100 transition mb-2"
              >
                <img
                  src="${emerglogs[i].image}"
                  alt="${emerglogs[i].fullName}"
                  class="rounded-3 rounded-lg shadow-sm"
                  style="width: 50px; height: 50px; object-fit: cover"
                />
                <div class="flex-grow-1">
                  <h6 class="fw-semibold mb-0">${emerglogs[i].fullName}</h6>
                  <small class="text-muted">${emerglogs[i].phoneNumber}</small>
                </div>
                <a href="tel:${emerglogs[i].phoneNumber}" class="btn btn-danger rounded-lg"
                  ><i class="fas fa-phone"></i
                ></a>
              </div>`;
  }

  emergSection.innerHTML = emergSection_cartona;
  displayNumbersOfEmergancy(); // function that show totals of added Emergancy
} // display fav items in emerg quick access

function uploadImageToFormIcon() {
  image_uploaded = image.files[0].name;
  default_image_icon_form.classList.add("d-none");
  form_image_upload.classList.remove("d-none");
  form_image_upload.src = `../images/${image_uploaded}`;
} // function that upload image to icon of form

function validation() {
  fullName.addEventListener("input", nameValidation);
  phoneNumber.addEventListener("input", phoneValidation);

  var validation_return = {
    nameValidation: nameValidation(), // nameValidation return true or false where will use in validation when click onn save button
    phoneValidation: phoneValidation(), // phoneValidation return true or false where will use in validation when click onn save button
  };

  return validation_return;
} // function collect all validation of inputs

function checkAbility() {
  this.toggleAttribute("checked");
} // check if checked attribute exist or not and put it or remove it

function alert_Error_MissingName() {
  Swal.fire({
    icon: "error",
    title: "Missing Name",
    text: "Please enter a name for the contact!",
  });
} // function that show alert error when input name is missing

function alert_Error_InvalidName() {
  Swal.fire({
    icon: "error",
    title: "Invalid Name",
    text: "Name should contain only letters and spaces (2-50 characters)",
  });
} // function that show alert error when input name is invalid

function alert_Error_MissingPhone() {
  Swal.fire({
    icon: "error",
    title: "Missing Phone",
    text: "Please enter a phone number!",
  });
} // function that show alert error when input phone is missing

function alert_Error_InvalidPhone() {
  Swal.fire({
    icon: "error",
    title: "Invalid Phone",
    text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
  });
} // function that show alert error when input phone is invalid

function alert_Error_DuplicatePhone(i) {
  Swal.fire({
    icon: "error",
    title: "Duplicate Phone Number",
    text: `A contact with this phone number already exists: ${cards[i].fullName}`,
  });
} // function that show alert error when Duplicate phone number where use i as parameter = index of cards to compare phone numbers in cards array

function collectData() {
  card = {
    image: image.files[0]
      ? `images/${image.files[0]?.name}`
      : `images/avatar-1.jpg`,
    fullName: fullName.value,
    phoneNumber: phoneNumber.value,
    emailAddress: emailAddress.value,
    Address: Address.value,
    Group: Group.value,
    notes: notes.value,
    favBtn: favBtn.hasAttribute("checked"), // check if you checked fav box in form or not
    emergBtn: emergBtn.hasAttribute("checked"), // check if you checked emerg box in form or not
    favChecked: favBtn.hasAttribute("checked"), // check if favChecked = true, then will put the fav icon even if make reload
    emergeChecked: emergBtn.hasAttribute("checked"), // check if emergeChecked = true, then will put the fav icon even if make reload
  };
  cards.push(card);
} // collect data from form and put in array called cards where save in local storage

function alert_Added_successfully() {
  Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact has been added successfully.",
    timer: 1500,
    showConfirmButton: false,
  });
} // function that show alert success when form is validated to add card

function alert_Updated_successfully() {
  Swal.fire({
    icon: "success",
    title: "Updated!",
    text: "  Contact has been updated successfully.",
    timer: 1500,
    showConfirmButton: false,
  });
} // function that show alert success when contact is updated

function cardsToLocalStorage() {
  localStorage.setItem("cards", JSON.stringify(cards));
} // save array named cards to local storage

function favLogToLocalStorage() {
  localStorage.setItem("favlogs", JSON.stringify(favlogs));
} // save array named favLog to local storage

function emergLogToLocalStorage() {
  localStorage.setItem("emerglogs", JSON.stringify(emerglogs));
} // save array named emergLog to local storage

function add_remove_iconQuickAccess(
  favIcon,
  emergIcon,
  favBtnCard,
  emergBtnCard,
  emergSpan
) {
  for (let i = 0; i < favIcon.length; i++) {
    favBtnCard[i].addEventListener("click", function () {
      /********** add Fav To Quick Access *************** */
      favIcon[i].classList.toggle("d-none");
      // make  favIcon[i].classList.contains("d-none") == false  due to d-none exist in classes where when click on fav or emerg btn will toggle d-none if exist will remove and then d-none == false, so will get in scope
      if (favIcon[i].classList.contains("d-none") == false) {
        addFavToQuickAccess(i); // "i" = the index of card when d-none == false "d-flex" get from btn of card when loop
        cards[i].favChecked = true;
        cardsToLocalStorage();
      } else {
        removeFavFromQuickAccess(i);
        cards[i].favChecked = false;
        cardsToLocalStorage();
      }
      displayNumbersOfFavorites(); // function that show totals of added Favorites
    });

    /********** add Emerg To Quick Access *************** */
    emergBtnCard[i].addEventListener("click", function () {
      emergIcon[i].classList.toggle("d-none");
      emergSpan[i].classList.toggle("d-none");
      if (emergIcon[i].classList.contains("d-none") == false) {
        addemergToQuickAccess(i);
        cards[i].emergeChecked = true;
        cardsToLocalStorage();
      } else {
        removeEmergFromQuickAccess(i);
        cards[i].emergeChecked = false;
        cardsToLocalStorage();
      }
      displayNumbersOfEmergancy(); // function that show totals of added Emergancy
    });
  }
} // add and remove items of quick access (star, heart) where call addFavToQuickAccess() and addemergToQuickAccess()

function addFavToQuickAccess(i) {
  if (localStorage.getItem("favlogs") == null) {
    favlogs.push(cards[i]);
    favLogToLocalStorage();
  } else {
    // Start else condition
    var existNumber = false; //declare variable to store boolean value to check on it in for-loop
    /**************** Start For-Loop for checking in phonenumber is match any phone number in fav quick access will return true*************************/
    for (var x = 0; x < favlogs.length; x++) {
      if (cards[i].phoneNumber === favlogs[x].phoneNumber) {
        existNumber = true;
      }
    }
    /**************** End For-Loop**************************************************************************************************/
    /************************* if phonenumber isn't match any phone number in fav quick access the existNumber is false by default ****/
    /************************* if phonenumber isn't match any phone number in fav quick access the existNumber is false by default ****/
    if (!existNumber) {
      favlogs.push(cards[i]);
      favLogToLocalStorage();
    }
    /*************************End if ************************************************************************************************/
    // End else condition
  }

  displayFavLog();
} // method to add item to quick access star where get in add_remove_iconQuickAccess()

function addemergToQuickAccess(i) {
  if (localStorage.getItem("emerglogs") == null) {
    emerglogs.push(cards[i]);
    emergLogToLocalStorage();
  } else {
    var existNumber = false;
    for (var x = 0; x < emerglogs.length; x++) {
      if (cards[i].phoneNumber === emerglogs[x].phoneNumber) {
        existNumber = true;
      }
    }
    if (!existNumber) {
      emerglogs.push(cards[i]);
      emergLogToLocalStorage();
    }
  }

  displayEmergLog();
} // method to add item to quick access heart where get in add_remove_iconQuickAccess()

function removeFavFromQuickAccess(i) {
  for (var x = 0; x < favlogs.length; x++) {
    if (cards[i].phoneNumber === favlogs[x].phoneNumber) {
      favlogs.splice(x, 1);
      favLogToLocalStorage();
    }
  }
  displayFavLog();
} // method to remove item from quick access star

function removeEmergFromQuickAccess(i) {
  for (var x = 0; x < emerglogs.length; x++) {
    if (cards[i].phoneNumber === emerglogs[x].phoneNumber) {
      emerglogs.splice(x, 1);
      emergLogToLocalStorage();
    }
  }
  displayEmergLog();
} // method to remove item from quick access heart

function add_remove_checkedIcon_card_form(
  favIcon,
  lastfavBtnBoolean,
  lastIndexOfCard,
  lastOfCards,
  emergIcon,
  lastEmergBtnBoolean
) {
  // if cards array in localStorage != null => get in scope, where if cards in localStorage = null it will push by collectData() where push in cards after collecting data and use addFavToQuickAccess(i) if favlogs array = null and use addemergToQuickAccess(i) if emerglogs array = null
  if (localStorage.getItem("cards") !== null) {
    if (lastfavBtnBoolean) {
      favIcon[lastIndexOfCard].classList.remove("d-none");
      addFavToQuickAccess(lastIndexOfCard); // get parameter index of last card where it will push to favlogs array
      lastOfCards.favChecked = true;
      cardsToLocalStorage();
    }
    if (lastEmergBtnBoolean) {
      emergIcon[lastIndexOfCard].classList.remove("d-none");
      addemergToQuickAccess(lastIndexOfCard); // get parameter index of last card where it will push to emerglogs array
      lastOfCards.emergeChecked = true;
      cardsToLocalStorage();
    }
  }
} // function that add fav and emerg icon on card when i checked it in form when entering data

function searchByName() {
  var displayedCard_cartona = "";
  var searchValue = searchBar.value;

  for (var i = 0; i < cards.length; i++) {
    if (
      cards[i].fullName.toLowerCase().includes(searchValue.trim().toLowerCase())
    ) {
      /***************** check of favChecked *********************/
      if (cards[i].favChecked) {
        var d_none = "";
      } else {
        d_none = "d-none";
      }
      /***************** check of favChecked *********************/

      /***************** check of emergeChecked *********************/
      if (cards[i].emergeChecked) {
        var emerg_d_none = "";
      } else {
        emerg_d_none = "d-none";
      }
      /***************** check of emergeChecked *********************/

      /***************** do after checking "if-else" *********************/
      displayedCard_cartona += `   <div class="col-sm-12 col-lg-6" >
              <div
                class="card contact-card border-gray-100 shadow-sm rounded-3 overflow-hidden"
              >
                <div class="card-body p-4">
                  <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="position-relative">
                      <img
                        src="${cards[i].image}"
                        alt="${cards[i].fullName}"
                        class="rounded-4 rounded-xl shadow-sm"
                        style="width: 76px; height: 76px; object-fit: cover"
                      />
                      <div
                        class="d-flex  ${emerg_d_none} avatar-icon-heart avatar-emergency text-white shadow position-absolute"
                      >
                        <i class="fas fa-heart-pulse fa-xs"></i>
                      </div>
                      <div
                        class="d-flex ${d_none} avatar-icon-star avatar-favorite text-white shadow position-absolute"
                      >
                        <i class="fas fa-star fa-xs"></i>
                      </div>
                    </div>
                    <div class="flex-grow-1 min-width">
                      <h5 class="fw-bold mb-1 text-gray-900">
                        ${cards[i].fullName}
                      </h5>
                      <div class="d-flex align-items-center gap-2 text-muted">
                        <div
                          class="icon-bg-blue blue-color rounded d-flex align-items-center justify-content-center"
                          style="width: 32px; height: 32px"
                        >
                          <i class="fas fa-phone text-blue-600 fa-xs"></i>
                        </div>
                        <span class="font-medium">${cards[i].phoneNumber}</span>
                      </div>
                    </div>
                  </div>

                  <div class="row g-3 small text-gray-600 mb-4">
                    <div class="col-12 d-flex align-items-center gap-3">
                      <div
                        class="violet-color icon-bg-violet rounded d-flex align-items-center justify-content-center"
                        style="width: 36px; height: 36px"
                      >
                        <i class="fas fa-envelope text-indigo-600"></i>
                      </div>
                      <span>${cards[i].emailAddress}</span>
                    </div>
                    <div class="col-12 d-flex align-items-center gap-3">
                      <div
                        class="emerald-color icon-bg-emerald rounded d-flex align-items-center justify-content-center"
                        style="width: 36px; height: 36px"
                      >
                        <i class="fas fa-location-dot text-emerald-600"></i>
                      </div>
                      <span>${cards[i].Address}</span>
                    </div>
                  </div>

                  <div class="d-flex flex-wrap gap-2 mb-4">
                    <span class="badge badge-group px-3 py-2 rounded-md"
                      >${cards[i].Group}</span
                    >
                    <span
                      class="d-flex ${emerg_d_none} badge badge-emergency px-3 py-2 rounded-md"
                      ><i class="fas fa-heart-pulse me-1"></i>Emergency</span
                    >
                  </div>

                  <div
                    class="border-top pt-3 d-flex justify-content-between align-items-center"
                  >
                    <div class="d-flex gap-2">
                      <a
                        href="tel:${cards[i].phoneNumber}"
                        class="btn btn-success btn-sm rounded-lg shadow-sm"
                        ><i class="fas fa-phone"></i
                      ></a>
                      <a
                        href="mailto:${cards[i].emailAddress}"
                        class="btn btn-primary btn-sm rounded-lg shadow-sm"
                        ><i class="fas fa-envelope"></i
                      ></a>
                    </div>
                    <div class="d-flex gap-2">
                      <button id="favBtnCard"
                        class="btn btn-warning btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-star"></i>
                      </button>
                      <button id="emergBtnCard"
                        class="btn btn-danger btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-heart-pulse"></i>
                      </button>
                      <button
                        class="btn btn-secondary btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-pen"></i>
                      </button>
                      <button class="btn btn-outline-danger btn-sm rounded-lg">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
    } else if (cards[i].phoneNumber.includes(searchValue.trim())) {
      /***************** check of favChecked *********************/
      if (cards[i].favChecked) {
        var d_none = "";
      } else {
        d_none = "d-none";
      }
      /***************** check of favChecked *********************/

      /***************** check of emergeChecked *********************/
      if (cards[i].emergeChecked) {
        var emerg_d_none = "";
      } else {
        emerg_d_none = "d-none";
      }
      /***************** check of emergeChecked *********************/

      /***************** do after checking "if-else" *********************/
      displayedCard_cartona += `   <div class="col-sm-12 col-lg-6" >
              <div
                class="card contact-card border-gray-100 shadow-sm rounded-3 overflow-hidden"
              >
                <div class="card-body p-4">
                  <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="position-relative">
                      <img
                        src="./images/avatar-1.jpg"
                        alt="${cards[i].fullName}"
                        class="rounded-4 rounded-xl shadow-sm"
                        style="width: 76px; height: 76px; object-fit: cover"
                      />
                      <div
                        class="d-flex  ${emerg_d_none} avatar-icon-heart avatar-emergency text-white shadow position-absolute"
                      >
                        <i class="fas fa-heart-pulse fa-xs"></i>
                      </div>
                      <div
                        class="d-flex ${d_none} avatar-icon-star avatar-favorite text-white shadow position-absolute"
                      >
                        <i class="fas fa-star fa-xs"></i>
                      </div>
                    </div>
                    <div class="flex-grow-1 min-width">
                      <h5 class="fw-bold mb-1 text-gray-900">
                        ${cards[i].fullName}
                      </h5>
                      <div class="d-flex align-items-center gap-2 text-muted">
                        <div
                          class="icon-bg-blue blue-color rounded d-flex align-items-center justify-content-center"
                          style="width: 32px; height: 32px"
                        >
                          <i class="fas fa-phone text-blue-600 fa-xs"></i>
                        </div>
                        <span class="font-medium">${cards[i].phoneNumber}</span>
                      </div>
                    </div>
                  </div>

                  <div class="row g-3 small text-gray-600 mb-4">
                    <div class="col-12 d-flex align-items-center gap-3">
                      <div
                        class="violet-color icon-bg-violet rounded d-flex align-items-center justify-content-center"
                        style="width: 36px; height: 36px"
                      >
                        <i class="fas fa-envelope text-indigo-600"></i>
                      </div>
                      <span>${cards[i].emailAddress}</span>
                    </div>
                    <div class="col-12 d-flex align-items-center gap-3">
                      <div
                        class="emerald-color icon-bg-emerald rounded d-flex align-items-center justify-content-center"
                        style="width: 36px; height: 36px"
                      >
                        <i class="fas fa-location-dot text-emerald-600"></i>
                      </div>
                      <span>${cards[i].Address}</span>
                    </div>
                  </div>

                  <div class="d-flex flex-wrap gap-2 mb-4">
                    <span class="badge badge-group px-3 py-2 rounded-md"
                      >${cards[i].Group}</span
                    >
                    <span
                      class="d-flex ${emerg_d_none} badge badge-emergency px-3 py-2 rounded-md"
                      ><i class="fas fa-heart-pulse me-1"></i>Emergency</span
                    >
                  </div>

                  <div
                    class="border-top pt-3 d-flex justify-content-between align-items-center"
                  >
                    <div class="d-flex gap-2">
                      <a
                        href="tel:${cards[i].phoneNumber}"
                        class="btn btn-success btn-sm rounded-lg shadow-sm"
                        ><i class="fas fa-phone"></i
                      ></a>
                      <a
                        href="mailto:${cards[i].emailAddress}"
                        class="btn btn-primary btn-sm rounded-lg shadow-sm"
                        ><i class="fas fa-envelope"></i
                      ></a>
                    </div>
                    <div class="d-flex gap-2">
                      <button id="favBtnCard"
                        class="btn btn-warning btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-star"></i>
                      </button>
                      <button id="emergBtnCard"
                        class="btn btn-danger btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-heart-pulse"></i>
                      </button>
                      <button
                        class="btn btn-secondary btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-pen"></i>
                      </button>
                      <button class="btn btn-outline-danger btn-sm rounded-lg">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
    } else if (
      cards[i].emailAddress.includes(searchValue.trim().toLowerCase())
    ) {
      /***************** check of favChecked *********************/
      if (cards[i].favChecked) {
        var d_none = "";
      } else {
        d_none = "d-none";
      }
      /***************** check of favChecked *********************/

      /***************** check of emergeChecked *********************/
      if (cards[i].emergeChecked) {
        var emerg_d_none = "";
      } else {
        emerg_d_none = "d-none";
      }
      /***************** check of emergeChecked *********************/

      /***************** do after checking "if-else" *********************/
      displayedCard_cartona += `   <div class="col-sm-12 col-lg-6" >
              <div
                class="card contact-card border-gray-100 shadow-sm rounded-3 overflow-hidden"
              >
                <div class="card-body p-4">
                  <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="position-relative">
                      <img
                        src="${cards[i].image}"
                        alt="${cards[i].fullName}"
                        class="rounded-4 rounded-xl shadow-sm"
                        style="width: 76px; height: 76px; object-fit: cover"
                      />
                      <div
                        class="d-flex  ${emerg_d_none} avatar-icon-heart avatar-emergency text-white shadow position-absolute"
                      >
                        <i class="fas fa-heart-pulse fa-xs"></i>
                      </div>
                      <div
                        class="d-flex ${d_none} avatar-icon-star avatar-favorite text-white shadow position-absolute"
                      >
                        <i class="fas fa-star fa-xs"></i>
                      </div>
                    </div>
                    <div class="flex-grow-1 min-width">
                      <h5 class="fw-bold mb-1 text-gray-900">
                        ${cards[i].fullName}
                      </h5>
                      <div class="d-flex align-items-center gap-2 text-muted">
                        <div
                          class="icon-bg-blue blue-color rounded d-flex align-items-center justify-content-center"
                          style="width: 32px; height: 32px"
                        >
                          <i class="fas fa-phone text-blue-600 fa-xs"></i>
                        </div>
                        <span class="font-medium">${cards[i].phoneNumber}</span>
                      </div>
                    </div>
                  </div>

                  <div class="row g-3 small text-gray-600 mb-4">
                    <div class="col-12 d-flex align-items-center gap-3">
                      <div
                        class="violet-color icon-bg-violet rounded d-flex align-items-center justify-content-center"
                        style="width: 36px; height: 36px"
                      >
                        <i class="fas fa-envelope text-indigo-600"></i>
                      </div>
                      <span>${cards[i].emailAddress}</span>
                    </div>
                    <div class="col-12 d-flex align-items-center gap-3">
                      <div
                        class="emerald-color icon-bg-emerald rounded d-flex align-items-center justify-content-center"
                        style="width: 36px; height: 36px"
                      >
                        <i class="fas fa-location-dot text-emerald-600"></i>
                      </div>
                      <span>${cards[i].Address}</span>
                    </div>
                  </div>

                  <div class="d-flex flex-wrap gap-2 mb-4">
                    <span class="badge badge-group px-3 py-2 rounded-md"
                      >${cards[i].Group}</span
                    >
                    <span
                      class="d-flex ${emerg_d_none} badge badge-emergency px-3 py-2 rounded-md"
                      ><i class="fas fa-heart-pulse me-1"></i>Emergency</span
                    >
                  </div>

                  <div
                    class="border-top pt-3 d-flex justify-content-between align-items-center"
                  >
                    <div class="d-flex gap-2">
                      <a
                        href="tel:${cards[i].phoneNumber}"
                        class="btn btn-success btn-sm rounded-lg shadow-sm"
                        ><i class="fas fa-phone"></i
                      ></a>
                      <a
                        href="mailto:${cards[i].emailAddress}"
                        class="btn btn-primary btn-sm rounded-lg shadow-sm"
                        ><i class="fas fa-envelope"></i
                      ></a>
                    </div>
                    <div class="d-flex gap-2">
                      <button id="favBtnCard"
                        class="btn btn-warning btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-star"></i>
                      </button>
                      <button id="emergBtnCard"
                        class="btn btn-danger btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-heart-pulse"></i>
                      </button>
                      <button
                        class="btn btn-secondary btn-sm rounded-lg shadow-sm"
                      >
                        <i class="fas fa-pen"></i>
                      </button>
                      <button class="btn btn-outline-danger btn-sm rounded-lg">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
    }
  }

  displayedCard.innerHTML = displayedCard_cartona;

  /**************** decleared variables from html in js due to they don't exist in real document but get from js not html *************** */
  var favIcon = document.querySelectorAll(".avatar-icon-star"); // icon of star
  var emergIcon = document.querySelectorAll(".avatar-icon-heart"); // icon of heart
  var favBtnCard = document.querySelectorAll("#favBtnCard"); // button of fav
  var emergBtnCard = document.querySelectorAll("#emergBtnCard"); // button of emerg
  var emergSpan = document.querySelectorAll(".badge-emergency"); // span of emergancy

  add_remove_iconQuickAccess(
    favIcon,
    emergIcon,
    favBtnCard,
    emergBtnCard,
    emergSpan
  ); // add and remove icon of quick access (star, heart)

  var favAndEmergIcon = {
    favIcon: favIcon,
    emergIcon: emergIcon,
  }; // object will use in return to use it in add_remove_checkedIcon_card_form() function where this function add fav and emerg icon on card when i checked it in form when entering data

  return favAndEmergIcon;
} // search By name

function nameValidation() {
  var nameRegex = /^[^0-9]{2,50}$/;
  if (nameRegex.test(fullName.value.trim())) {
    invalid_name.classList.add("d-none");
    return true;
  } else {
    fullName.value.trim() === ""
      ? invalid_name.classList.add("d-none")
      : invalid_name.classList.remove("d-none");
    return false;
  }
} // validation by name will call in validation() function as addEventListener and return boolean of nameValidation() to use it when click on save btn to show invalid sweet alert

function phoneValidation() {
  var phoneRegex = /^(\+2)?(010|011|012|015)[0-9]{8,8}$/;
  if (phoneRegex.test(phoneNumber.value.trim())) {
    invalid_phone.classList.add("d-none");
    return true;
  } else {
    phoneNumber.value.trim() === ""
      ? invalid_phone.classList.add("d-none")
      : invalid_phone.classList.remove("d-none");
    return false;
  }
} // validation by phone number will call in validation() function as addEventListener and return boolean of phoneValidation() to use it when click on save btn to show invalid sweet alert

function displayNumbersOfContacts() {
  total_contacts.innerHTML = `<span>${cards.length}</span>`;
} // function that show totals of added contacts

function displayNumbersOfFavorites() {
  total_fav.innerHTML = `<span>${favlogs.length}</span>`;
} // function that show totals of added Favorites

function displayNumbersOfEmergancy() {
  total_emerg.innerHTML = `<span>${emerglogs.length}</span>`;
} // function that show totals of added Emergancy

function update(updateBtn) {
  for (let i = 0; i < cards.length; i++) {
    updateBtn[i].addEventListener("click", function () {
      updateDataToForm(i); // get data to form again
      saveBtn.classList.add("d-none");
      updateBtnForm.classList.remove("d-none");
      updatedCardIndex = i; // index decleared global to use in showUpdatedData()
    });
  }
} // make update when click on updateBtn

function updateDataToForm(i) {
  var modalInstance = bootstrap.Modal.getOrCreateInstance(contactModal);
  modalInstance.show();

  /*********** Start upload Image **************************/
  image_uploaded = cards[i].image;
  default_image_icon_form.classList.add("d-none");
  form_image_upload.classList.remove("d-none");
  form_image_upload.src = `../${image_uploaded}`;
  /*********** End upload Image **************************/

  fullName.value = cards[i].fullName;
  phoneNumber.value = cards[i].phoneNumber;
  emailAddress.value = cards[i].emailAddress;
  Address.value = cards[i].Address;
  Group.value = cards[i].Group;
  notes.value = cards[i].notes;
  if (cards[i].favBtn === true) {
    favBtn.setAttribute("checked", "");
    cards[i].favChecked = true;
  } else {
    favBtn.removeAttribute("checked");
    cards[i].favChecked = false;
  }

  if (cards[i].emergBtn === true) {
    emergBtn.setAttribute("checked", "");
    cards[i].favChecked = true;
  } else {
    emergBtn.removeAttribute("checked");
    cards[i].favChecked = false;
  }
} // get data to form again

function showUpdatedData() {
  card = {
    image: image.files[0]
      ? `images/${image.files[0]?.name}`
      : `images/avatar-1.jpg`,
    fullName: fullName.value,
    phoneNumber: phoneNumber.value,
    emailAddress: emailAddress.value,
    Address: Address.value,
    Group: Group.value,
    notes: notes.value,
    favBtn: favBtn.hasAttribute("checked"), // check if you checked fav box in form or not
    emergBtn: emergBtn.hasAttribute("checked"), // check if you checked emerg box in form or not
    favChecked: favBtn.hasAttribute("checked"), // check if favChecked = true, then will put the fav icon even if make reload
    emergeChecked: emergBtn.hasAttribute("checked"), // check if emergeChecked = true, then will put the fav icon even if make reload
  };
  cards.splice(updatedCardIndex, 1, card);
  favlogs.splice(updatedCardIndex, 1, card);
  emerglogs.splice(updatedCardIndex, 1, card);
  cardsToLocalStorage();
  favLogToLocalStorage();
  emergLogToLocalStorage();

  /***************** check of favChecked *********************/
  if (cards[updatedCardIndex].favChecked === true) {
    addFavToQuickAccess(updatedCardIndex);
  } else {
    removeFavFromQuickAccess(updatedCardIndex);
  }
  /***************** check of favChecked *********************/

  /***************** check of emergeChecked *********************/
  if (cards[updatedCardIndex].emergeChecked === true) {
    addemergToQuickAccess(updatedCardIndex);
  } else {
    removeEmergFromQuickAccess(updatedCardIndex);
  }
  /***************** check of emergeChecked *********************/

  displayCards();
  displayFavLog();
  displayEmergLog();
  /**************************** Start Close Form ************************** */
  var modalInstance = bootstrap.Modal.getOrCreateInstance(contactModal);
  modalInstance.hide();
  form.reset();
  /**************************** End Close Form ************************** */
  saveBtn.classList.remove("d-none");
  updateBtnForm.classList.add("d-none");
  alert_Updated_successfully();
  default_image_icon_form.classList.remove("d-none");
  form_image_upload.classList.add("d-none");
  form_image_upload.src = ``;
  favBtn.removeAttribute("checked");
  emergBtn.removeAttribute("checked");
} // data updated to display in browser

function deleted(deleteBtn) {
  for (let i = 0; i < cards.length; i++) {
    deleteBtn[i].addEventListener("click", function () {
      deletedContact(i);
    });
  }
} // make delete when click on deleteBtn

function deletedContact(i) {
  var deletedCard = cards[i];
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${cards[i].fullName}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact has been deleted.",
        timer: 1500,
        showConfirmButton: false,
      });

      cards.splice(i, 1);

      // Remove from fav & emerg logs by phone number
      favlogs = favlogs.filter(
        (item) => item.phoneNumber !== deletedCard.phoneNumber
      );
      emerglogs = emerglogs.filter(
        (item) => item.phoneNumber !== deletedCard.phoneNumber
      );

      cardsToLocalStorage();
      favLogToLocalStorage();
      emergLogToLocalStorage();
      displayCards();
      displayFavLog();
      displayEmergLog();
      displayNumbersOfContacts();
    }
  });
}
/********************************* End Functions *****************************************************************/

// bug => if i search in input-search and i put or remove any contact to or from quick access, the index of card after searching will be the original index of cards arrangment in position before use searching that push or remove other item
