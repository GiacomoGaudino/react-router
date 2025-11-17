import { useEffect, useState } from "react";

export default function SubscriptionPage() {
    const [subscription] = useState(() => {
        const saved = localStorage.getItem("copilotProSubscription");
        return saved ? JSON.parse(saved) : {
            plan: "Copilot Pro",
            status: "Active",
            startDate: "2024-01-01",
            renewalDate: "2025-01-01",
            price: "10.00",
            features: [
                "Unlimited code completions",
                "Advanced AI suggestions",
                "Priority support",
                "Access to GPT-4 model",
                "Multi-file editing"
            ]
        };
    });

    useEffect(() => {
        // Initialize localStorage if not already set
        if (!localStorage.getItem("copilotProSubscription")) {
            localStorage.setItem("copilotProSubscription", JSON.stringify(subscription));
        }
    }, [subscription]);

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <h1 className="mb-4">Il Mio Piano Copilot Pro</h1>
                    
                    <div className="card shadow-sm mb-4">
                        <div className="card-header bg-primary text-white">
                            <h3 className="mb-0">{subscription.plan}</h3>
                        </div>
                        <div className="card-body">
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <p className="mb-2">
                                        <strong>Stato:</strong>
                                        <span className={`ms-2 badge ${subscription.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                                            {subscription.status === 'Active' ? 'Attivo' : subscription.status}
                                        </span>
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <p className="mb-2">
                                        <strong>Prezzo:</strong> €{subscription.price}/mese
                                    </p>
                                </div>
                            </div>
                            
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <p className="mb-2">
                                        <strong>Data di inizio:</strong> {new Date(subscription.startDate).toLocaleDateString('it-IT')}
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <p className="mb-2">
                                        <strong>Prossimo rinnovo:</strong> {new Date(subscription.renewalDate).toLocaleDateString('it-IT')}
                                    </p>
                                </div>
                            </div>

                            <hr />

                            <h4 className="mb-3">Funzionalità incluse</h4>
                            <ul className="list-group list-group-flush">
                                {subscription.features.map((feature, index) => (
                                    <li key={index} className="list-group-item">
                                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="card-footer text-muted">
                            <small>
                                Il tuo abbonamento si rinnoverà automaticamente il {new Date(subscription.renewalDate).toLocaleDateString('it-IT')}
                            </small>
                        </div>
                    </div>

                    <div className="alert alert-info">
                        <h5>
                            <i className="bi bi-info-circle me-2"></i>
                            Gestisci il tuo abbonamento
                        </h5>
                        <p className="mb-0">
                            Puoi modificare o cancellare il tuo abbonamento in qualsiasi momento dalle impostazioni del tuo account.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
