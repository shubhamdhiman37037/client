import React, { useEffect, useState } from 'react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import Layout from '../includes/Layout';
import { useDispatch, useSelector } from 'react-redux';
import { getCms, updatecms } from '../../apis/cmsApis';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Termsconditions() {
    const dispatch = useDispatch();
    const aboutus = useSelector((state) => state.cms);
    const data = aboutus.data;
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const getAboutus = async()=>{
        await dispatch(getCms({ id: 2 }));
    }
    useEffect(() => {
        getAboutus()
    }, []);
    useEffect(() => {
        if (data) {
            setTitle(data.title || '');
            setContent(data.content || '');
        }
    }, [data]);
    const handleSubmit = async(e) => {
        e.preventDefault();
        await dispatch(updatecms({id:2, content}))
        getAboutus()
        toast.success("Terms and Conditions Updated Successfully")
    };
    return (
        <>
            <Layout />
            <div className="app-content content">
                <div className="content-wrapper container-xxl p-0">
                    <div className="content-body">
                        <section className="section">
                            <div className="section-header rounded py-4 shadow" style={{ marginTop: "-48px", padding: "17px" }}>
                                <h1 id="animated_box">Terms and Conditions</h1>
                            </div>
                            <div className="section-body">
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-12">
                                            <div className="card shadow">
                                                <div className="card-body">
                                                    <div className="form-group row mb-4">
                                                        <div className="col-12">
                                                            <label
                                                                className="col-form-label col- text-dark font-weight-bold py-1"
                                                                style={{ float: "left", fontSize: "20px", fontWeight: "900" }}>
                                                                Title
                                                            </label>
                                                            <input id="title" type="text" className="form-control" name="title" value={title} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="App">
                                                        <CKEditor editor={ClassicEditor}
                                                            data={content} onChange={(event, editor) => {
                                                            const data = editor.getData(); setContent(data) }}/>
                                                    </div>
                                                    <div className="form-group row mb-4 py-4">
                                                        <div className="col-sm-12 col-md-7">
                                                            <button
                                                                id="updateContent"
                                                                className="btn btn-primary float-left"
                                                                type="submit">
                                                                Update
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
}
export default Termsconditions
