import React, { useState } from 'react';
import { Modal, Button, Card, Row, Col, Typography } from 'antd';
import { CrownFilled, RocketFilled, StarFilled } from '@ant-design/icons';
import './index.scss';
import useCost from '../../../../hooks/cost';

const { Title, Text } = Typography;

const Plan = ({ title, price, features, icon, recommended }: any) => {
    const { subscribeToken } = useCost();
    return (
        <Card
            className={`upgrade-plan ${recommended ? 'recommended' : ''}`}
            title={
                <div className="plan-header">
                    {icon}
                    <Title level={4}>{title}</Title>
                    {recommended && <div className="recommended-badge">Recommended</div>}
                </div>
            }
        >
            <div className="plan-price">
                <Title level={3}>{price}</Title>
                <Text type="secondary">/month</Text>
            </div>
            <ul className="feature-list">
                {features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                ))}
            </ul>
            <Button type={recommended ? 'primary' : 'default'}  block>
                Choose Plan
            </Button>
        </Card>
    );
}

const UpgradeModal = ({ visible, onClose }: any) => {
    const plans = [
        {
            title: 'Basic',
            price: '$9.99',
            icon: <StarFilled className="plan-icon" />,
            features: [
                'Up to 5 smart contracts',
                'Basic templates',
                'Email support',
                'Basic analytics'
            ]
        },
        {
            title: 'Pro',
            price: '$24.99',
            icon: <CrownFilled className="plan-icon" />,
            recommended: true,
            features: [
                'Unlimited smart contracts',
                'Advanced templates',
                'Priority support',
                'Advanced analytics',
                'Custom branding'
            ]
        },
        {
            title: 'Enterprise',
            price: '$99.99',
            icon: <RocketFilled className="plan-icon" />,
            features: [
                'Everything in Pro',
                'Dedicated support',
                'Custom development',
                'SLA guarantee',
                'Team collaboration'
            ]
        }
    ];

    return (
        <Modal
            visible={visible}
            onCancel={onClose}
            width={1000}
            footer={null}
            className="upgrade-modal"
            title={
                <div className="modal-header">
                    <Title level={2}>Upgrade Your Plan</Title>
                    <Text>Choose the perfect plan for your needs</Text>
                </div>
            }
        >
            <Row gutter={[24, 24]} justify="center">
                {plans.map((plan, index) => (
                    <Col key={index} xs={24} md={8}>
                        <Plan {...plan} />
                    </Col>
                ))}
            </Row>
        </Modal>
    );
};

export default UpgradeModal;
