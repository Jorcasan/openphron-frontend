import React, { useState, useEffect, useContext, } from 'react';
import { useParams } from 'react-router-dom';
import useOracle from '../../hooks/useOracle';
import useQuestions from '../../hooks/useQuestions';
import "./index.scss";
import TextField from "../../components/textField"
import QuestionAnswer from '../../components/question';
import Modal from "../../components/modal";
import image from "../../assets/oracleImage.webp"
import Button from '../../components/button';

const DetailOracle = () => {

    const { id } = useParams();
    const { oracle, subscribe } = useOracle({ id }) as UseOracleReturn;
    const { questions } = useQuestions();
    const { name, description, subscriptionPrice } = oracle as Oracle;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isData, setIsData] = useState("Loading...")

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    useEffect(() => {
        setTimeout(() => {
            console.log("nodata");
            if (!oracle) setIsData("No Data!");
        }, 5000)
    }, [oracle])

    return (
        <div className='detail-oracle-page'>
            {
                !oracle ?
                    <div className='loading' >
                        <h1 className='no-data'  >{isData}</h1>
                        {
                            isData !== "No Data!" && <div className='loader' ></div>
                        }
                    </div> :
                    <>
                        <OracleDataContrainer openModal={openModal} subscriptionPrice={subscriptionPrice} name={name} description={description} />
                        <QuestionContrainer questions={questions} oracle={oracle} />
                        <SubScribleModal subscribe={subscribe} isModalOpen={isModalOpen} closeModal={closeModal} />
                    </>
            }
        </div>
    )
}

const OracleDataContrainer = ({ description, openModal, subscriptionPrice, name }) => {
    return (
        <div className='oracle-data-container'>
            <div className='oracle-data-container-left'>
                <img src={image} alt="oracle-detail-image" />
            </div>
            <div className='oracle-data-container-right'>
                <div className='left-content'>
                    <div className='oracle-data-container-right-top'>
                        <span className='items'>NAME: <span style={{ color: '#4850E4FF' }}>{name ? name : ""}</span></span>
                    </div>
                    <div className='oracle-data-container-right-main'>
                        <p>
                            <span className='title'>DESCRIPTION: </span>
                            {description}
                        </p>
                    </div>
                    <hr />
                </div>
                <div className='right-content'>
                    <div className='oracle-data-container-right-top'>
                        <span className='price'>PRICE: <span style={{ color: '#4850E4FF' }}>{subscriptionPrice}</span></span>
                    </div>
                    <button onClick={openModal} className='subscribe-button'>subscribe</button>
                </div>
            </div>
        </div>
    )
}

const QuestionContrainer = ({ questions, oracle }) => {
    return (
        <div className='questions-container'>
            {
                !oracle ? <></> :
                    questions && questions.map((question: Question, index) => (
                        (oracle && question.oracleId === oracle.id) ?
                            <QuestionAnswer key={index} oracle={oracle} question={question} questionId={question.id} />
                            : ""
                    ))
            }
        </div>
    )
}

const SubScribleModal = ({ subscribe, isModalOpen, closeModal }) => {
    const [contractAddress, setContractAddress] = useState("");
    const [isLoading, setLoading] = useState(false);

    const onSubscribe = async () => {
        try {
            setLoading(true);
            await subscribe(contractAddress)
            setLoading(false);
            closeModal();
        } catch (error) {
            setLoading(false);
        }
    }

    return (
        <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title={"Subscribe this Oracle"}
        >
            <TextField
                value={contractAddress}
                type='text'
                tagType='input'
                onChange={(e) => setContractAddress(e.target.value)}
                label='Contract Address Please'
            />
            {/* <TextField
                value={'SUBSCRIBE'}
                tagType='button'
                onChange={() => subscribe(contractAddress)}
            /> */}
            <Button
                onClick={onSubscribe}
                value={isLoading?"Loading":"SUBSCRIBE"}
                isLoading={isLoading}
            >
            </Button>
        </Modal>
    )
}

export default DetailOracle;