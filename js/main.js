var contactNameInput = document.getElementById("fullName");
var contactPhoneNumInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("address");
var contactGroupInput = document.getElementById("group");
var contactNotesInput = document.getElementById("notes");
var contactImageInput = document.getElementById("photoInput");
var contactFavoriteInput = document.getElementById("isFavorite");
var contactEmergencyInput = document.getElementById("isEmergency");

var contactList = [];
var updatedIndex = -1;

var rowData = document.getElementById("rowData");

var contactDataFromLocalStorage = localStorage.getItem("contactData");

if (contactDataFromLocalStorage) {
  contactList = JSON.parse(contactDataFromLocalStorage);

  displayContact();
}

console.log(contactList);

function saveContact() {
  if (validName()) {
    if (validPhoneNumber()) {
      if (duplicatedPhoneNumber()) {
        var contactOpject = {
          name: contactNameInput.value,
          phone: contactPhoneNumInput.value,
          email: contactEmailInput.value,
          address: contactAddressInput.value,
          group: contactGroupInput.value,
          notes: contactNotesInput.value,
          image: contactImageInput.files[0]
            ? "./images/" + contactImageInput.files[0].name
            : null,
          favorite: contactFavoriteInput.checked,
          emergency: contactEmergencyInput.checked,
        };

        if (updatedIndex === -1) {
          // Add new contact
          contactList.push(contactOpject);
          Swal.fire({
            title: "Added!",
            icon: "success",
            draggable: true,
            showConfirmButton: false,
            timer: 1500,
          });
        } else {
          // Update existing contact
          contactList.splice(updatedIndex, 1, contactOpject);
          updatedIndex = -1;

          Swal.fire({
            title: "Updated!",
            icon: "success",
            draggable: true,
            showConfirmButton: false,
            timer: 1500,
          });
        }

        displayContact();
        localStorage.setItem("contactData", JSON.stringify(contactList));
        clearForm();

        var modalElement = document.getElementById("addContactModal");

        var modalInstance = bootstrap.Modal.getInstance(modalElement);

        modalInstance.hide();
      } else {
        Swal.fire({
          icon: "error",
          title: "Duplicate Phone Number",
          text: "A contact with this phone number already exists",
          footer: '<a href="#">Why do I have this issue?</a>',
        });
      }
    } else {
      Swal.fire({
        icon: "error",
        title: "Missing phone",
        text: "Please enter a phone for the contact!",
        footer: '<a href="#">Why do I have this issue?</a>',
      });
    }
  } else {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
  }
}

function displayContact() {
  var box = "";
  var favbox = "";
  var emerbox = "";
  var favcount = 0;
  var emercount = 0;

  for (var i = 0; i < contactList.length; i++) {
    var nameParts = contactList[i].name.trim().split(/\s+/);

    var initials =
      nameParts[0].charAt(0).toUpperCase() +
      (nameParts[1] ? nameParts[1].charAt(0).toUpperCase() : "");

    box += `
        
        <div class="col-md-6">
                    <div class="contact-card">
                      <div class="contact-header">
                        <div class="contact-avatar bg-danger"> ${
                          contactList[i].image
                            ? `<img class="h-100 rounded-2" src="${contactList[i].image}" alt="User Image" />`
                            : initials
                        }
  
</div>
                        <div class="contact-info">
                          <h4>${contactList[i].name}</h4>
                        </div>
                      </div>
                      <div class="contact-details">
                        <div class="contact-detail phone">
                          <i class="fas fa-phone"></i>
                          <span>${contactList[i].phone}</span>
                        </div>
                        <div class="contact-detail email">
                          <i class="fas fa-envelope"></i>
                          <span>${contactList[i].email}</span>
                        </div>
                        <div class="contact-detail address">
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${contactList[i].address}</span>
                        </div>
                      </div>
                      <div class="contact-tags">
                        <span class="tag other">${contactList[i].group}</span>
                      </div>
                      <div class="contact-actions">
                        <button class="contact-action call" title="Call">
                                               <a href="tel:${contactList[i].phone}">
    <i class="fas fa-phone"></i>
  </a>
          
                        </button>
                        <button class="contact-action email" title="Email">
                           <a href="mailto:${contactList[i].email}">
    <i class="fas fa-envelope"></i>
    
  </a>
                        </button>
                       <button
  class="contact-action favorite"
  title="Favorite"
  onclick="toggleFavorite(${i})"
>
  <i class="fas fa-star ${contactList[i].favorite ? "text-warning" : ""}"></i>
</button>

<button
  class="contact-action emergency"
  title="Emergency"
  onclick="toggleEmergency(${i})"
>
  <i class="fas fa-heart ${contactList[i].emergency ? "text-danger" : ""}"></i>
</button>
                        <button class="contact-action" title="Edit" data-bs-toggle="modal"
            data-bs-target="#addContactModal" onclick="readyToUpdate(${i})">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
        `;

    document.getElementById("totalContacts").innerHTML = i + 1;
    if (contactList[i].favorite) {
      favcount++;
      favbox += `
          
          <div class="sidebar-contact-card">
                  <div
                    class="sidebar-contact-avatar"
                    style="background: #3b82f6"
                  >
                    ${
                      contactList[i].image
                        ? `<img class="h-100 rounded-2" src="${contactList[i].image}" alt="User Image" />`
                        : initials
                    }
  
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactList[i].name}</h5>
                    <p>${contactList[i].phone}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                                      <a href="tel:${contactList[i].phone}">
    <i class="fas fa-phone"></i>
  </a>
                  </button>
                </div>
          `;
    }
    if (contactList[i].emergency) {
      emercount++;
      emerbox += `
          
          <div class="sidebar-contact-card">
                  <div
                    class="sidebar-contact-avatar"
                    style="background: #3b82f6"
                  >
                    ${
                      contactList[i].image
                        ? `<img class="h-100 rounded-2" src="${contactList[i].image}" alt="User Image" />`
                        : initials
                    }
  
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactList[i].name}</h5>
                    <p>${contactList[i].phone}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                                      <a href="tel:${contactList[i].phone}">
    <i class="fas fa-phone"></i>
  </a>
                  </button>
                </div>
          `;
    }
  }

  rowData.innerHTML = box;
  document.getElementById("favoritesList").innerHTML = favbox;
  document.getElementById("emergencyList").innerHTML = emerbox;

  document.getElementById("favoritesCount").innerHTML = favcount;
  document.getElementById("emergencyCount").innerHTML = emercount;
}

function clearForm() {
  contactNameInput.value = "";
  contactPhoneNumInput.value = "";
  contactAddressInput.value = "";
  contactEmailInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";
}

function deleteContact(index) {
  // console.log("delete" + index);

  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete Wayne Stafford? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        title: "Deleted!",
        text: "Your Contact has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
      contactList.splice(index, 1);
      displayContact();

      localStorage.setItem("contactData", JSON.stringify(contactList));
    }
  });
}

function readyToUpdate(index) {
  updatedIndex = index;
  contactNameInput.value = contactList[index].name;
  contactPhoneNumInput.value = contactList[index].phone;
  contactAddressInput.value = contactList[index].address;
  contactEmailInput.value = contactList[index].email;
  contactGroupInput.value = contactList[index].group;
  contactNotesInput.value = contactList[index].notes;
}

function updateContact() {
  var contactOpject = {
    name: contactNameInput.value,
    phone: contactPhoneNumInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    notes: contactNotesInput.value,
  };

  contactList.splice(updatedIndex, 1, contactOpject);

  console.log(contactList);
}

var inputSearchValue = document.getElementById("searchInput");

function search() {
  console.log(inputSearchValue.value);

  var box = "";

  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name
        .toLowerCase()
        .includes(inputSearchValue.value.toLowerCase())
    ) {
      var nameParts = contactList[i].name.trim().split(/\s+/);

      var initials =
        nameParts[0].charAt(0).toUpperCase() +
        (nameParts[1] ? nameParts[1].charAt(0).toUpperCase() : "");
      box += `
        
        <div class="col-md-6">
                    <div class="contact-card">
                      <div class="contact-header">
                        <div class="contact-avatar bg-danger"> ${
                          contactList[i].image
                            ? `<img class="h-100 rounded-2" src="${contactList[i].image}" alt="User Image" />`
                            : initials
                        }</div>
                        <div class="contact-info">
                          <h4>${contactList[i].name}</h4>
                        </div>
                      </div>
                      <div class="contact-details">
                        <div class="contact-detail phone">
                          <i class="fas fa-phone"></i>
                          <span>${contactList[i].phone}</span>
                        </div>
                        <div class="contact-detail email">
                          <i class="fas fa-envelope"></i>
                          <span>${contactList[i].email}</span>
                        </div>
                        <div class="contact-detail address">
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${contactList[i].address}</span>
                        </div>
                      </div>
                      <div class="contact-tags">
                        <span class="tag other">${contactList[i].group}</span>
                      </div>
                      <div class="contact-actions">
                        <button class="contact-action call" title="Call">
                            <a href="tel:${contactList[i].phone}">
    <i class="fas fa-phone"></i>
  </a>
                        </button>
                        <button class="contact-action email" title="Email">
                            <a href="mailto:${contactList[i].email}">
    <i class="fas fa-envelope"></i>
    
  </a>
                        </button>
                        <button
                          class="contact-action favorite"
                          title="Favorite"
                        >
                          <i class="far fa-star"></i>
                        </button>
                        <button
                          class="contact-action emergency"
                          title="Emergency"
                        >
                          <i class="far fa-heart"></i>
                        </button>
                        <button class="contact-action" title="Edit" data-bs-toggle="modal"
            data-bs-target="#addContactModal" onclick="readyToUpdate(${i})">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
        `;
    }
  }

  rowData.innerHTML = box;
}

function validName() {
  var contactNameRegex = /^(?=.*[A-Za-z])[A-Za-z ]{2,50}$/;

  if (contactNameRegex.test(contactNameInput.value)) {
    document.getElementById("fullName").classList.remove("border-danger");
    document.getElementById("invalidNameAlarm").classList.add("d-none");
    console.log("valid");
    return true;
  } else {
    document.getElementById("fullName").classList.add("border-danger");
    document.getElementById("invalidNameAlarm").classList.remove("d-none");
    console.log("not valid");
    return false;
  }
}
function validPhoneNumber() {
  var contactPhoneNumberRegex =
    /^(?:(?:\+20|0020)1[0125][0-9]{8}|01[0125][0-9]{8})$/;

  if (contactPhoneNumberRegex.test(contactPhoneNumInput.value)) {
    document.getElementById("phoneNumber").classList.remove("border-danger");
    document.getElementById("invalidPhoneAlarm").classList.add("d-none");
    return true;
  } else {
    document.getElementById("phoneNumber").classList.add("border-danger");
    document.getElementById("invalidPhoneAlarm").classList.remove("d-none");
    return false;
  }
}

function validPhoneNumber() {
  var contactPhoneNumberRegex =
    /^(?:(?:\+20|0020)1[0125][0-9]{8}|01[0125][0-9]{8})$/;

  if (contactPhoneNumberRegex.test(contactPhoneNumInput.value)) {
    document.getElementById("phoneNumber").classList.remove("border-danger");
    document.getElementById("invalidPhoneAlarm").classList.add("d-none");
    return true;
  } else {
    document.getElementById("phoneNumber").classList.add("border-danger");
    document.getElementById("invalidPhoneAlarm").classList.remove("d-none");
    return false;
  }
}

function validEmailNumber() {
  var contactEmailRegex = /[^@\s]+@[^@\s]+\.[^@\s]+/;

  if (contactEmailRegex.test(contactEmailInput.value)) {
    document.getElementById("emailAddress").classList.remove("border-danger");
    document.getElementById("invalidEmailAlarm").classList.add("d-none");
  } else {
    document.getElementById("emailAddress").classList.add("border-danger");
    document.getElementById("invalidEmailAlarm").classList.remove("d-none");
  }
}

function toggleFavorite(index) {
  contactList[index].favorite = !contactList[index].favorite;

  localStorage.setItem("contactData", JSON.stringify(contactList));

  displayContact();
}

function toggleEmergency(index) {
  contactList[index].emergency = !contactList[index].emergency;

  localStorage.setItem("contactData", JSON.stringify(contactList));

  displayContact();
}

function duplicatedPhoneNumber() {
  for (var i = 0; i < contactList.length; i++) {
    if (contactPhoneNumInput.value == contactList[i].phone) {
      return false;
    }
  }
  return true;
}
