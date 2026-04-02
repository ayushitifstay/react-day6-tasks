import React, { useEffect, useState } from 'react'
import styles from '../BookingFrom/BookingForm.module.css'
import useDebounce from '../../Hooks/useDebounce'

const BookingForm = () => {

  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "",
    idType: "",
    requests: "",
  });

  const debouncedName = useDebounce(values.name, 500);

  
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValues = {
      ...values,
      [name]: value
    };

    setValues(updatedValues);

    const newErrors = validate(updatedValues);
    delete newErrors.name; 

    setErrors(newErrors);
  };
  const [errors, setErrors] = useState({});


  useEffect(() => {
    if (!debouncedName) return;

    let error = "";
    if (debouncedName.length < 3) {
      error = "Minimum 3 characters required";
    }

    setErrors(prev => {
      if (prev.name === error) return prev;

      const updated = { ...prev };

      if (error) {
        updated.name = error;
      } else {
        delete updated.name;
      }

      return updated;
    });

  }, [debouncedName]);


  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };


  const validate = (values) => {
    const errors = {};

    if (!values.name) {
      errors.name = "Name is required";
    } else if (values.name.length < 3) {
      errors.name = "Minimum 3 characters required";
    }

    if (!values.email) {
      errors.email = "Email is required";
    } else if (
      !values.email.includes("@") || !values.email.includes(".")
    ) {
      errors.email = "Invalid email format";
    }

    if (!values.phone) {
      errors.phone = "Phone is required";
    } else if (
      values.phone.length !== 10 ||
      values.phone[0] < 6 ||
      isNaN(values.phone)
    ) {
      errors.phone = "Enter valid 10 digit phone no";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!values.checkin) {
      errors.checkin = "Check-in date required";
    } else if (new Date(values.checkin) < today) {
      errors.checkin = "Cannot be in the past";
    }

    if (!values.checkout) {
      errors.checkout = "Check-out date required";
    } else if (new Date(values.checkout) <= new Date(values.checkin)) {
      errors.checkout = "Must be after check in";
    }

    if (!values.guests) {
      errors.guests = "Select no of guests";
    }

    if (!values.idType) {
      errors.idType = "Select ID proof";
    }

    if (values.requests && values.requests.length > 200) {
      errors.requests = "Max 200 characters allowed";
    }

    return errors; 
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    const allTouched = {};
    Object.keys(values).forEach(key => {
      allTouched[key] = true;
    });

    setTouched(allTouched);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);

      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setIsSubmitting(false);
      setIsSuccess(true);
    }
  };


  if (isSuccess) {
    return (
      <div className={styles.scard}>
        <h2>Booking Confirmed</h2>

        <p><strong>Name:</strong> {values.name}</p>
        <p><strong>Email:</strong> {values.email}</p>
        <p><strong>Guests:</strong> {values.guests}</p>
        <p><strong>Check-in:</strong> {values.checkin}</p>
        <p><strong>Check-out:</strong> {values.checkout}</p>

        <button
          className={styles.btn}
          onClick={() => {
            setValues({
              name: "",
              email: "",
              phone: "",
              checkin: "",
              checkout: "",
              guests: "",
              idType: "",
              requests: ""
            });
            setErrors({});
            setTouched({});
            setIsSuccess(false);
          }}
        >
          Book Another PG
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Book a PG</h2>

      <form className={styles.form} onSubmit={handleSubmit}>

        <div className={styles.group}>
          <label>Full Name</label>
          <input type='text' name='name' value={values.name}
            onChange={handleChange} onBlur={handleBlur} />
          {touched.name && errors.name && (
            <p className={styles.error}>{errors.name}</p>
          )}
        </div>

        <div className={styles.group}>
          <label>Email</label>
          <input type='text' name='email' value={values.email}
            onChange={handleChange} onBlur={handleBlur} />
          {touched.email && errors.email && (
            <p className={styles.error}>{errors.email}</p>
          )}
        </div>

        <div className={styles.group}>
          <label>Phone</label>
          <input type='text' name='phone' value={values.phone}
            onChange={handleChange} onBlur={handleBlur} />
          {touched.phone && errors.phone && (
            <p className={styles.error}>{errors.phone}</p>
          )}
        </div>

        <div className={styles.group}>
          <label>Check-in-Date</label>
          <input type='date' name='checkin' value={values.checkin}
            onChange={handleChange} onBlur={handleBlur} />
          {touched.checkin && errors.checkin && (
            <p className={styles.error}>{errors.checkin}</p>
          )}
        </div>

        <div className={styles.group}>
          <label>Check-out-Date</label>
          <input type='date' name='checkout' value={values.checkout}
            onChange={handleChange} onBlur={handleBlur} />
          {touched.checkout && errors.checkout && (
            <p className={styles.error}>{errors.checkout}</p>
          )}
        </div>

        <div className={styles.group}>
          <label>Number of Guests</label>
          <select name='guests' value={values.guests}
            onChange={handleChange} onBlur={handleBlur}>
            <option value="">Select</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
          {touched.guests && errors.guests && (
            <p className={styles.error}>{errors.guests}</p>
          )}
        </div>

        <div className={styles.group}>
          <label>ID Proof Type</label>
          <select name='idType' value={values.idType}
            onChange={handleChange} onBlur={handleBlur}>
            <option value="">Select</option>
            <option value="aadhaar">Aadhaar</option>
            <option value="pan">PAN</option>
            <option value="passport">Passport</option>
          </select>
          {touched.idType && errors.idType && (
            <p className={styles.error}>{errors.idType}</p>
          )}
        </div>

        <div className={styles.group}>
          <label>Special Requests</label>
          <textarea name='requests' maxLength="200"
            value={values.requests}
            onChange={handleChange} onBlur={handleBlur} />
          {touched.requests && errors.requests && (
            <p className={styles.error}>{errors.requests}</p>
          )}
          <p className={styles.charcount}>
            {values.requests.length}/200
          </p>
        </div>

        <button
          type='submit'
          className={styles.btn}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Booking..." : "Book Now"}
        </button>

      </form>
    </div>
  );
};

export default BookingForm;