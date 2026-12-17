import React, {useEffect, useRef, useState} from 'react';
import s from './Contacts.module.scss';
import styleContainer from '../common/styles/Container.module.scss';
import Title from "../common/Components/Title/Title";
import emailjs from '@emailjs/browser';
import {useFormik} from "formik";
import Reveal from "../common/Components/Reveal/Reveal";

const SUCCESS_MESSAGE_MS = 6000;
const ERROR_MESSAGE_MS = 10000;

const validate = (values) => {
    const errors = {};

    if (!values.userName.trim()) {
        errors.userName = 'Required';
    } else if (values.userName.trim().length < 3) {
        errors.userName = 'Your name must be 3 characters or more';
    }

    if (!values.email) {
        errors.email = 'Required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = 'Invalid email address';
    }

    if (!values.textarea.trim()) {
        errors.textarea = 'Required';
    } else if (values.textarea.trim().length < 3) {
        errors.textarea = 'Your message must be 3 characters or more';
    }

    return errors;
};

function Contacts() {
    // status: null | 'success' | 'error'
    const [status, setStatus] = useState(null);
    const statusTimer = useRef(null);

    const showStatus = (value, duration) => {
        clearTimeout(statusTimer.current);
        setStatus(value);
        statusTimer.current = setTimeout(() => setStatus(null), duration);
    };

    useEffect(() => () => clearTimeout(statusTimer.current), []);

    const formik = useFormik({
        initialValues: {
            email: '',
            userName: '',
            textarea: ''
        },
        validate,
        onSubmit: async (values, {resetForm}) => {
            try {
                await emailjs.send('service_tqyq6kj', 'template_9x2ipjy',
                    {
                        to_name: values.userName,
                        from_name: values.email,
                        message: values.textarea
                    }, 'nzNTTdjJF4OfXs4sH');    //Public Key
                // Clear the form only after the message was actually sent,
                // so the user does not lose the text if sending fails.
                resetForm();
                showStatus('success', SUCCESS_MESSAGE_MS);
            } catch (e) {
                console.error('EmailJS send failed:', e?.status, e?.text ?? e);
                showStatus('error', ERROR_MESSAGE_MS);
            }
        },
    });

    return (
        <div id='contact' className={s.contactsBlock}>
            <div className={`${styleContainer.container} ${s.contacts}`}>
                <Title text={'Contact'}/>
                <Reveal>
                    <form onSubmit={formik.handleSubmit} className={s.form} noValidate>
                        <input type="text" className={s.input}
                               placeholder={'Name'}
                               {...formik.getFieldProps('userName')}
                        />
                        {formik.touched.userName && formik.errors.userName &&
                        <div className={s.error}>{formik.errors.userName}</div>}

                        <input type="email" className={s.input}
                               placeholder={'E-mail'}
                               {...formik.getFieldProps('email')}
                        />
                        {formik.touched.email && formik.errors.email &&
                        <div className={s.error}>{formik.errors.email}</div>}

                        <textarea
                            placeholder={'Enter your question'}
                            {...formik.getFieldProps('textarea')}
                        />
                        {formik.touched.textarea && formik.errors.textarea &&
                        <div className={s.error}>{formik.errors.textarea}</div>}
                        {status === 'success' && <p className={`${s.status} ${s.sendMessage}`}>Your message has been sent</p>}
                        {status === 'error' && <p className={`${s.status} ${s.errorMessage}`}>Sorry, there was an error sending</p>}
                        <button type="submit"
                                className={`${styleContainer.button} ${s.button}`}
                                disabled={formik.isSubmitting}
                        ><span className={styleContainer.descriptionBtn}>
                            {formik.isSubmitting ? 'Sending...' : 'Send message'}
                        </span>
                        </button>
                    </form>
                </Reveal>
            </div>
        </div>
    )
}

export default Contacts;
