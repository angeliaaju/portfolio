export type Project = {
 slug:string; number:string; title:string; subtitle:string; category:string; type:"Research"|"Engineering"; date:string; image:string|null; summary:string; tags:string[]; sections:[string,string][]; links?:{label:string;url:string}[]; note:string; highlights?:{value:string;label:string}[];
};

export const projects: Project[] = [
{
 slug:"shift-algebra", number:"01", title:"Shift Algebra", subtitle:"Forecasting Model Behaviour Under Composed Image Transformations",
 category:"ONGOING INDEPENDENT RESEARCH", type:"Research", date:"Ongoing", image:null,
 summary:"A composition-aware forecasting approach that asks whether measurements from simpler image transformations can predict classifier behaviour under longer transformation sequences.",
 highlights:[{value:"54.2%",label:"lower six-measure MAE on sealed CIFAR-100"},{value:"64.3%",label:"lower MAE on six unseen architecture families"}],
 tags:["CIFAR-10","CIFAR-100","EMNIST","Robustness","Calibration","Compositional Modelling"],
 sections:[
  ["Research question","Can a model's response to clean images, individual corruptions and directed pairs of transformations forecast its behaviour under longer compositions—without exhaustively evaluating every possible sequence?"],
  ["Behavioural signals","The work builds forecasters for six signals: classification margin, feature drift, expected calibration error (ECE), balanced accuracy, overall accuracy and confidence. The goal is to capture complementary views of predictive behaviour rather than relying on accuracy alone."],
  ["Composition-aware forecasting","The approach uses measurements from simpler transformation settings to estimate behaviour under more complex compositions. This frames transformation sequences as structured compositions whose downstream effects may be forecast from a smaller set of observations."],
  ["Sealed CIFAR-100 confirmation","On sealed CIFAR-100 confirmation data, the combined normalized six-measure MAE decreased from 0.554 to 0.254, a 54.2% reduction. When the frozen method was transferred to six unseen architecture families without refitting, MAE decreased from 0.912 to 0.326, a 64.3% reduction."],
  ["Prospective corruption tests","Prospective common-corruption tests reduced normalized error by 18.2% on CIFAR-100 and 29.9% on CIFAR-10. These are reported experimental results from the current research, not a claim of universal robustness."],
  ["Limitations and next steps","Model-selection regret remains a limitation. Official CIFAR-10-C evaluation is identified as future work. Further work can examine the stability of forecasts across transformation families and the conditions under which composition-based estimates fail."],
  ["Research setting","Independent research using CIFAR-10, CIFAR-100 and EMNIST. The work connects empirical robustness, calibration, representation drift and compositional structure in image transformations."]
 ],
 note:"This case study reflects the current research résumé. Reported metrics are presented as research results supplied by the author; official CIFAR-10-C evaluation is future work and model-selection regret remains a stated limitation."
},
{
 slug:"deep-pomcp", number:"02", title:"Deep-POMCP", subtitle:"Neural Belief-Space Planning for Multi-Agent Pursuit–Evasion",
 category:"CAPSTONE RESEARCH · NIT CALICUT", type:"Research", date:"February 2026", image:null,
 summary:"A continuous research project extending POMCP towards decentralized neural belief-space planning and coordination under partial observability, occlusion and adversarial motion.",
 highlights:[{value:"40% → 70%",label:"continuous MuJoCo capture success"},{value:"18.6×",label:"faster belief matching than optimal-transport EMD"},{value:"36%",label:"fewer redundant MCTS calls"}],
 tags:["POMDPs","POMCP","PointNet","Policy–Value Networks","DAG-MCTS","Multi-Agent Planning","MuJoCo"],
 sections:[
  ["Research problem","Cooperative pursuit–evasion becomes difficult when agents cannot observe the full environment, obstacles cause occlusion, dynamics are continuous and an adversary changes its behaviour. The project studies planning over uncertain beliefs while coordinating multiple agents."],
  ["From POMCP to neural belief-space planning","The work is one continuous capstone research project. Its earlier foundation explored particle-filter belief representations, time-division multiplexing, K-Means belief partitioning, soft-wall penalties and A*-based tactical planning. The later Deep-POMCP direction builds on this foundation rather than representing a separate project."],
  ["Neural belief representation","The later framework uses permutation-invariant PointNet representations of particle beliefs, allowing the planner to encode sets of possible states without depending on particle ordering."],
  ["Policy, value and search","An AlphaZero-style policy–value network is combined with event-triggered Monte Carlo Tree Search and latent belief-graph DAG search. The design aims to guide planning while avoiding repeated work across related belief states."],
  ["Decentralized coordination","Low-bandwidth intention sharing supports coordinated pincer manoeuvres between agents. The project explores how agents can communicate useful intent without requiring unrestricted exchange of their full internal beliefs."],
  ["Reported evaluation","The current résumé reports continuous MuJoCo capture success increasing from 40% to 70% (14/20 versus 8/20), a 179.4-step reduction in 2D capture time, 18.6× faster belief matching than optimal-transport EMD, and 36% fewer redundant MCTS calls. Earlier project material also reports a 90% capture success rate versus 42% for baseline POMCP across 100 automated episodes; this is a separate reported experiment and should be interpreted in the context of its original setup."],
  ["Orbital pursuit–defense extension","An additional setting studies spacecraft pursuit and defense using Clohessy–Wiltshire relative-motion dynamics. It is an extension within this same research project, not a separate portfolio project."],
  ["Research themes","Partially observable decision processes, particle filtering, multi-agent coordination, neural set representations, Monte Carlo planning, belief graphs and continuous dynamical systems."]
 ],
 note:"This is presented as one continuous capstone research project. Performance figures are reproduced from the supplied résumé and project reports; they are not independently revalidated here. The orbital pursuit–defense study is an extension within Deep-POMCP. Advisor: Dr. Anup Aprem."
},
{
 slug:"ehc-cyclegan", number:"03", title:"EHC-CycleGAN", subtitle:"CBCT-to-Synthetic CT Translation for Radiation Therapy",
 category:"HEALTHCARE AI · MEDICAL IMAGING", type:"Research", date:"May 2026", image:null,
 summary:"An Edge-HU Conditioned CycleGAN approach to CBCT-to-synthetic-CT translation, with objectives aimed at preserving anatomical structure and Hounsfield-unit fidelity.",
 highlights:[{value:"0.9557",label:"SSIM on 8,008 unseen slices"},{value:"38.04 HU",label:"MAE (± 27.82)"},{value:"34.93 dB",label:"PSNR"}],
 tags:["CycleGAN","CBCT","Synthetic CT","Hounsfield Units","Sobel Edges","SSIM"],
 sections:[
  ["Problem context","Cone-beam CT (CBCT) and conventional CT differ in image characteristics. This project explores CBCT-to-synthetic-CT translation for adaptive radiotherapy workflows, with an emphasis on preserving anatomical structure and tissue-related intensity information."],
  ["Model design","The project describes an Edge-HU Conditioned CycleGAN. Adversarial and cycle-consistency objectives are combined with tissue-weighted Hounsfield Unit losses, Sobel-edge preservation and SSIM-based structural constraints."],
  ["Structural and intensity objectives","The loss design addresses complementary properties: tissue-weighted HU terms encourage intensity fidelity, Sobel-edge terms emphasize boundaries, and SSIM encourages structural similarity. These are retrospective image-quality objectives, not evidence of clinical effectiveness."],
  ["Reported evaluation","The supplied résumé reports evaluation on 8,008 unseen slices, with MAE of 38.04 ± 27.82 HU, SSIM of 0.9557 and PSNR of 34.93 dB."],
  ["Scope and limitations","The results are retrospective image metrics. The project is not presented as clinically validated, approved for treatment planning, or suitable for diagnostic use. Further methodological details should be interpreted against the original project presentation and report."]
 ],
 note:"Based on the supplied AI minor presentation and research résumé. Metrics are retrospective image-quality results only; no clinical validation or deployment is claimed."
},
{
 slug:"pantrysync", number:"04", title:"PantrySync", subtitle:"A Smart Pantry Prototype Connecting Device Telemetry, Cloud Data and a Flutter App",
 category:"INTERNET OF THINGS · CLOUD APPLICATIONS", type:"Engineering", date:"June 2025", image:"/images/pantrysync-architecture.png",
 summary:"A smart-kitchen prototype combining a Flutter mobile application, Wokwi ESP32/MicroPython simulation, Azure IoT Hub MQTT telemetry, a Node.js API and Azure Cosmos DB.",
 tags:["Flutter","Dart","Node.js","Express 5","MicroPython","Azure IoT Hub","MQTT","Cosmos DB"],
 sections:[
  ["What the system does","PantrySync monitors pantry or refrigerator contents and presents the consolidated inventory through a Flutter mobile app. The prototype is designed around device telemetry and cloud-backed state, with user-facing inventory and recipe workflows."],
  ["Mobile application","The Flutter app is organised around main.dart, a Pantry Item model and screens for fridge devices, recipes and recipe details. The refrigerator interface can display inventory-related attributes such as weight, temperature, battery level, expiry dates and recipes, as described in the supplied project notes."],
  ["Device simulation and telemetry","The Wokwi/MicroPython simulator publishes initial and incremental sensor payloads for three logical devices to Azure IoT Hub over MQTT. The simulator represents the device side of the prototype; the supplied material does not establish that physical ESP32 devices were deployed."],
  ["Cloud processing and persistence","Azure-side processing stores and enriches Cosmos DB documents. A populate.js script seeds a master pantry catalogue, while the Azure Function layer enriches stored documents with names and categories. Cosmos DB provides the persistence layer for the consolidated pantry state."],
  ["API and state reconstruction","The Express API in pantrysyncapi/index.js exposes GET /api/currentstate/:deviceId. It reconstructs the current state by combining the initial device state with chronological updates and returns a consolidated inventory for the FridgeDevicesScreen."],
  ["End-to-end flow","The simulator sends telemetry to Azure IoT Hub; cloud processing persists and enriches updates in Cosmos DB; the Node.js API reads and reconstructs the latest device state; and the Flutter app requests and displays the inventory. Recipe requests follow the API path shown in the supplied architecture diagram."],
  ["Technology and repository layout","The repository is organised into fridge_app (Flutter screens, model, assets and widget test), pantrysyncapi (Express API, Azure Function integration and data population script), and wokwiesp32simulator (MicroPython/Wokwi simulator). The stack includes Flutter 3.7/Dart SDK 3.7.2, Node.js 18+ with Express 5, @azure/cosmos, axios, cors and Flutter packages including http, google_fonts and shared_preferences."],
  ["Running the prototype","The Flutter client is started from fridge_app after flutter pub get. The API is started from pantrysyncapi after npm install and npm start; it listens on PORT or defaults to 3000. The simulator requires valid Wi-Fi and Azure IoT Hub credentials. The supplied repository notes identify a hard-coded Azure Function URL in the API and placeholder simulator credentials that must be configured before use."]
 ],
 links:[{label:"GitHub repository",url:"https://github.com/Angeliaaju/pantrysync"}],
 note:"Based on the supplied repository description and architecture diagram. The simulator uses placeholder credentials that must be configured. The architecture documents a Wokwi simulation, not a verified physical-device deployment."
},
{
 slug:"microservices", number:"05", title:"Scalable Lightweight Microservice Architecture", subtitle:"A containerised service architecture with API mediation and operational monitoring",
 category:"DISTRIBUTED SYSTEMS · CLOUD NATIVE", type:"Engineering", date:"January 2025", image:"/images/microservice-hackathon-architecture.png",
 summary:"A lightweight microservice demonstration organised around an API Gateway, User Management and Data Storage services, with Prometheus metrics and Grafana dashboards.",
 tags:["Node.js","Docker","Microservices","API Gateway","Prometheus","Grafana","Kubernetes concepts"],
 sections:[
  ["Architecture overview","The system is organised into core services and a monitoring layer. The core-services boundary contains an API Gateway, Data Storage and User Management components; the monitoring boundary contains Prometheus and Grafana."],
  ["Request flow and service boundaries","The client sends user and data requests through the API Gateway. The gateway proxies requests to the User Management service, which returns user data. The architecture labels the service implementation files as app.js and depicts the data-storage component separately."],
  ["Containerisation","The repository describes independent services packaged in Docker containers. Containerisation is used to support portability across environments, isolate service dependencies and provide a consistent runtime. The documentation includes a Docker-based execution flow for the backend service."],
  ["Monitoring and observability","Prometheus scrapes metrics from the services, and Grafana queries Prometheus as its data source to display dashboards. This provides a monitoring path alongside the application request flow."],
  ["Scaling status","The repository describes changing Kubernetes deployment replicas as the intended way to scale the User Management service, but explicitly identifies this as future work. The portfolio therefore does not claim a completed Kubernetes scaling deployment."],
  ["Engineering focus","Service decomposition, API mediation, container isolation, service communication and operational visibility through metrics and dashboards."]
 ],
 links:[{label:"GitHub repository",url:"https://github.com/Angeliaaju/microservice-hackathon"}],
 note:"Based on the supplied README excerpt and architecture diagram. The README describes Kubernetes replica-based scaling as future work; this case study does not claim that scaling was implemented."
},
{
 slug:"codeinit-user-management", number:"06", title:"Code.INIT() — User Management Platform", subtitle:"Angular frontend, Spring Boot REST services and JWT-based access control",
 category:"CODE.INIT() HACKATHON · SECOND RUNNER-UP", type:"Engineering", date:"2025", image:"/images/codeinit-user-management-architecture.png",
 summary:"A containerised user-management application built for the Code.INIT() Hackathon, combining an Angular client, Spring Boot backend, JWT security and Prometheus–Grafana monitoring.",
 tags:["Angular","TypeScript","Java","Spring Boot","JWT","Docker","Nginx","Prometheus","Grafana"],
 sections:[
  ["Project overview","The platform is a user-management demonstration application. The Angular frontend supports login and administrative workflows, while the Spring Boot backend exposes user-management operations through an HTTP REST API."],
  ["Angular frontend","The frontend is organised around an application shell, navigation bar and routed pages for registration, login, profile, user listing and user updates. Route guards protect authenticated areas, and the Users API Service calls the backend over HTTP."],
  ["Backend service layer","The Spring Boot application exposes a User Controller that delegates operations to a User Management Service. Documented operations include adding, modifying, deleting and viewing users, along with login/logout and token refresh functionality."],
  ["JWT authentication and role-aware access","The security architecture includes Security Configuration, a JWT Auth Filter, JWT Token Utilities and a User Details Service. The filter validates tokens and user details are loaded through the user-details service. The project documentation notes that login and logout were housed within this service at the time, with a parent-container/microfrontend arrangement described as a future target."],
  ["Data model and persistence","The diagram identifies a Users Repository, Request Response DTO and Users Entity. These components support persistence and transfer of user data through the service layer."],
  ["Docker and frontend delivery","The backend is containerised using an OpenJDK 17 base image. The Angular frontend uses a multi-stage Docker build: Node.js compiles the app, and Nginx serves the generated browser assets. The repository describes the backend and frontend as independently containerised components."],
  ["Monitoring","Spring Boot Actuator and Micrometer expose application metrics at the Prometheus endpoint. Prometheus scrapes the backend metrics, and Grafana is configured to use Prometheus as its data source for dashboards."],
  ["Recognition","The project received Second Runner-up recognition at the Code.INIT() Hackathon at NIT Calicut. The supplied résumé also records team-lead responsibility for the scalable microservice and observability solution."]
 ],
 links:[{label:"GitHub repository",url:"https://github.com/Angeliaaju/codeinithackathonnitc"}],
 note:"Based on the supplied repository documentation and architecture diagram. The README describes Kubernetes replica scaling as future work; no production-scale deployment is claimed."
},
{
 slug:"rag-pipeline", number:"07", title:"Production-Style RAG Pipeline", subtitle:"A research-paper ingestion and retrieval workflow",
 category:"GENERATIVE AI · INFORMATION RETRIEVAL", type:"Engineering", date:"June 2025", image:null,
 summary:"An automated research-paper pipeline using document processing, hybrid retrieval, reranking and LLM-based response generation.",
 tags:["Airflow","OpenSearch","PostgreSQL","LlamaIndex","BM25","Vector Retrieval","Langfuse"],
 sections:[
  ["Ingestion workflow","The project uses Apache Airflow to orchestrate research-paper ingestion, with parsing, chunking, embedding generation and indexing across the retrieval stack."],
  ["Hybrid retrieval","The pipeline combines BM25 keyword retrieval with vector retrieval, followed by reranking to improve the relevance of retrieved passages."],
  ["Response generation and observability","LlamaIndex supports the retrieval-augmented generation workflow and LLM-based response generation. Langfuse is integrated for tracing and observability."],
  ["Reported result","The supplied résumé reports a 70% improvement in retrieval accuracy. The exact evaluation protocol and baseline are not described in the résumé, so the figure is retained as a reported project result rather than a generalised benchmark claim."]
 ],
 note:"Based on the supplied résumé. The 70% retrieval-accuracy improvement is a reported project result; its evaluation protocol and baseline should be added if the project report or repository provides them."
}
];
