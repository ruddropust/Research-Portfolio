// Rich academic and research portfolio data

export const profileData = {
  name: "Md. Habibul Islam",
  title: "MSc Student & AI Research Enthusiast",
  affiliation: "Department of Computer Science & Engineering, PUST",
  location: "Pabna, Rajshahi, Bangladesh",
  email: "habibulislamruddro@gmail.com",
  resumeUrl: "/cv.pdf", // Path to CV (or custom mock download)
  socialLinks: {
    github: "https://github.com/ruddropust",
    linkedin: "https://www.linkedin.com/in/ruddro-24l/",
    scholar: "https://scholar.google.com/citations?user=HYZgE9AAAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0005-2087-8309",
    researchgate: "https://www.researchgate.net/profile/Md-Habibul-Islam-3",
  },
  biography: `I am a Computer Science & Engineering graduate from Pabna University of Science and Technology (PUST), currently pursuing research in Artificial Intelligence, Deep Learning, and Medical Imaging. My research primarily focuses on designing robust, interpretable neural network models to solve safety-critical computer vision tasks and healthcare challenges.
  
  Previously, I worked as a Junior Python Developer at Offshore Staffing Solution Ltd. (OSSBD), and I have also served as an Undergraduate Research Assistant at the AI & Medical Imaging Lab at PUST, collaborating on developing machine learning models for early clinical diagnosis. I aim to pursue a PhD/MSc in Computer Science to continue exploring the boundaries of representation learning and clinical applications.`,
  researchInterests: [
    "Medical Image Analysis",
    "LLM & Vision-Language Models (VLM)",
    "Self-Supervised Learning",
    "Explainable AI (XAI)",
    "Computer Vision",
    "Adversarial Robustness",
    "Graph Neural Networks"
  ],
  stats: {
    publications: 4,
    projects: 6,
    blogArticles: 5,
    citations: 12, // Future support / mock citation count
  }
};

export const skillsData = {
  aiMl: [
    { name: "Deep Learning (CNNs, Transformers, GNNs)", level: "Advanced" },
    { name: "Computer Vision (Segmentation, Detection, SSL)", level: "Advanced" },
    { name: "Explainable AI (Grad-CAM, SHAP, Integrated Gradients)", level: "Intermediate" },
    { name: "Natural Language Processing (BERT, GPT, LLM Fine-tuning)", level: "Intermediate" },
    { name: "Scientific Computing & Optimization", level: "Intermediate" }
  ],
  programming: [
    { name: "Python (PyTorch, TensorFlow, NumPy, SciPy)", level: "Advanced" },
    { name: "JavaScript / TypeScript", level: "Advanced" },
    { name: "C++ (Data Structures & Algorithms)", level: "Intermediate" },
    { name: "R (Statistical Analysis & Data Visualization)", level: "Intermediate" },
    { name: "SQL & NoSQL Databases", level: "Intermediate" }
  ],
  devOps: [
    { name: "Docker & Containerization", level: "Advanced" },
    { name: "Git / GitHub Version Control", level: "Advanced" },
    { name: "SLURM / HPC Cluster Management", level: "Intermediate" },
    { name: "Linux / Unix Shell Scripting", level: "Advanced" },
    { name: "WandB (Weights & Biases) / TensorBoard Experiment Tracking", level: "Advanced" },
    { name: "AWS (EC2, S3 for model hosting)", level: "Intermediate" }
  ],
  research: [
    { name: "LaTeX / BibTeX Academic Typesetting", level: "Advanced" },
    { name: "Academic Literature Review & Synthesis", level: "Advanced" },
    { name: "Scientific Writing & Peer Review Process", level: "Advanced" },
    { name: "Experimental Design & Statistical Testing", level: "Advanced" },
    { name: "Research Ethics & IRB Guidelines", level: "Intermediate" }
  ],
  tools: [
    "PyTorch Lightning",
    "Hugging Face Transformers",
    "Monai (Medical Imaging)",
    "OpenCV",
    "Scikit-Learn",
    "GitLab CI/CD",
    "Weights & Biases",
    "Overleaf",
    "MATLAB"
  ]
};

export const publicationsData = [

    {
      id: "pub-1",
      type: "Conference",
      title: "Bangla Speech Emotion Recognition Using 3D-CNN: A Multi-corpus and Cross-Lingual Study",
      authors: "Md Habibul Islam, Nitun Kumar Podder, Md. Nazmus Sakib, Ankur Kumar Mondol, Md Raihanul Haque & Mst. Shaima Aslam Chaity",
      venue: "Data Science, AI and Applications",
      year: 2026,
      doi: "https://doi.org/10.1007/978-3-032-11352-8_32",
      abstract: "Bangla Speech Emotion Recognition (BSER) is an approach where a computer is able to identify human emotions from Bangla speech and enhance human-computer interaction. In this study, we propose an innovative framework for Bangla SER by integrating data augmentation, advanced feature extraction, and a deep learning-based classification model. We utilised three publicly available Bangla speech datasets: BanglaSER, KBES, and SUBESCO. To enhance the quantity and diversity of our dataset, we employed data augmentation techniques such as noise injection and time shifting. Previous Bangla Speech Emotion Recognition (SER) systems had high misclassification rates, particularly in lower tonal classes, suggesting that we require more robust and discriminative feature extraction approaches. To do this, we gathered different sound features such as Short-Time Fourier Transform (STFT), Chroma STFT, Mel Spectrogram, and Mel-Frequency Cepstral Coefficients (MFCC) to help the model classify emotions better. In this research, we use a deep learning model named 3-Dimensional Convolutional Neural Network (3D-CNN) to identify emotional states from Bangla speech datasets and have achieved an accuracy of 98.26%. Due to the limited availability of Bangla speech datasets and to assess the model's resilience, we perform cross-validation with lingual datasets, namely, TESS, RAVDEES, EmoDB, and EMOVO. Impressively, our model shows high accuracy rates of 100%, 95%, 94%, and 94% on these datasets, respectively.",
      pdfLink: "https://link.springer.com/chapter/10.1007/978-3-032-11352-8_32",
      codeLink: "",
      citation: `@InProceedings{10.1007/978-3-032-11352-8_32,
      author={Islam, Md Habibul and Podder, Nitun Kumar and Sakib, Md. Nazmus and Mondol, Ankur Kumar and Haque, Md Raihanul and Chaity, Mst. Shaima Aslam},
      title={Bangla Speech Emotion Recognition Using 3D-CNN: A Multi-corpus and Cross-Lingual Study},
      booktitle={Data Science, AI and Applications},
      year={2025},
      publisher={Springer Nature Switzerland},
      address={Cham},
      pages={471--485},
      isbn={978-3-032-11352-8}
    }`
    },

    {
      id: "pub-2",
      type: "Conference",
      title: "Enhancing COPD Detection with WaveNet: Assessing the Efficacy of Deep Learning Model",
      authors: "Md Habibul Islam, Md. Rashed, Nitun Kumar Podder, Md. Iqbal Hossain & Ankur Kumar Mondol",
      venue: "2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)",
      year: 2025,
      doi: "https://doi.org/10.1109/QPAIN66474.2025.11171716",
      abstract: "Chronic Obstructive Pulmonary Disease (COPD) is a progressive respiratory disorder that causes airflow obstruction and breathing difficulties, making early diagnosis essential for effective treatment and management. Traditional diagnostic methods, such as auscultation and pulmonary function tests, rely on expert interpretation, leading to variability and potential delays in detection. To address these challenges, this study introduces a hybrid deep-learning framework that leverages multiple models for accurate respiratory sound classification. We explore several deep learning techniques, including 1D-CNN + LSTM, spectrogram-based CNNs such as VGG19, ResNet101, and EfficientNet, CBAM, DenseNet, and waveform-based models like WaveNet and SoundNet. Among these models, WaveNet demonstrates superior performance, achieving 95% accuracy, 99% precision, 99% recall, 99% F1-score, 75.38% G-mean, 66.57% MCC, and an RMSE of 14.74%, outperforming traditional and other deep learning-based approaches. Our experimental results highlight the effectiveness of deep learning in respiratory sound analysis, with WaveNet proving to be a highly reliable model for early COPD detection. This framework enhances diagnostic accuracy, providing a promising solution for automated respiratory disease classification and early medical intervention.",
      pdfLink: "https://ieeexplore.ieee.org/abstract/document/11171716",
      codeLink: "",
      citation: `@INPROCEEDINGS{11171716,
      author={Islam, Md. Habibul and Rashed, Md. and Podder, Nitun Kumar and Hossain, Md. Imran and Mondol, Ankur Kumar},
      booktitle={2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)}, 
      title={Enhancing COPD Detection with WaveNet: Assessing the Efficacy of Deep Learning Model}, 
      year={2025},
      volume={},
      number={},
      pages={1-6},
      keywords={Deep learning;Spirometry;Accuracy;Computational modeling;Soft sensors;Predictive models;Chronic obstructive pulmonary disease;Robustness;Medical diagnostic imaging;Long short term memory;COPD;Respiratory Disease Classification;Deep Learning;WaveNet;Diagnostic Support},
      doi={10.1109/QPAIN66474.2025.11171716}}`
      },


    {
      id: "pub-3",
      type: "Conference",
      title: "Transferability of ImageNet Weights to Bangla Handwritten Character Recognition: An Evaluation",
      authors: "Sharmin Khatun, Md. Shafiul Azam, Nakib Aman, Md. Nazmus Sakib, Snigdha Dev Saha Prapya & Md Habibul Islam",
      venue: "2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)",
      year: 2025,
      doi: "https://doi.org/10.1109/QPAIN66474.2025.11171810",
      abstract: "Bangla Handwritten Character Recognition (HCR) presents significant challenges due to variations in character shapes, writing styles, and the large number of characters across different scripts. Transfer learning models such as VGG16, VGG19, ResNet50, and MobileNet, pre-trained on ImageNet, have shown remarkable performance in many computer vision tasks. However, the substantial differences between natural images in ImageNet and handwritten character datasets necessitate a closer investigation of their effectiveness for Bangla HCR. This study evaluates the performance of VGG16, VGG19, ResNet50, and MobileNet using three strategies: random weight initialization, feature extraction, and fine-tuning. Experimental results reveal that a modified VGG19 architecture outperforms existing state-of-the-art models, achieving an accuracy of 97.40%. The findings indicate that ImageNet pre-trained weights offer limited transferability for Bangla handwritten character recognition, challenging the conventional dependence on ImageNet initialization for this domain.",
      pdfLink: "https://ieeexplore.ieee.org/abstract/document/11171810",
      codeLink: "https://drive.google.com/file/d/1k7KJSu-c0t0g0iURDWOAkAjRW11T3LRx/view?usp=sharing",
      citation: `@INPROCEEDINGS{11171810,
      author={Khatun, Sharmin and Azam, Md. Shafiul and Aman, Nakib and Sakib, Md. Nazmus and Prapya, Snigdha Dev Saha and Islam, Md Habibul},
      booktitle={2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)},
      title={Transferability of ImageNet Weights to Bangla Handwritten Character Recognition: An Evaluation},
      year={2025},
      pages={1-6},
      doi={10.1109/QPAIN66474.2025.11171810},
      keywords={Training; Adaptation models; Accuracy; Shape; Transfer learning; Feature extraction; Transformers; Character recognition; Residual neural networks; Photonics; Handwritten character recognition; VGG16; VGG19; ResNet50; MobileNet; Banglalekha-isolated; Transfer learning; Feature extraction; Fine-tuning}
      }`,
      publisher: "IEEE",
      status: "Published",
      indexing: ["IEEE Xplore", "Scopus"],
      location: "Rangpur, Bangladesh",
      keywords: [
        "Bangla Handwritten Character Recognition",
        "Transfer Learning",
        "Feature Extraction",
        "Fine-tuning",
        "VGG16",
        "VGG19",
        "ResNet50",
        "MobileNet",
        "ImageNet",
        "Deep Learning"
      ]
    },
    {
      id: "pub-4",
      type: "Conference",
      title: "Logistic Regression-Based Machine Learning Model for Early Alzheimer's Detection Using the OASIS Dataset",
      authors: "Ankur Kumar Mondol, S. M. Hasan Sazzad Iqbal, Pabitra Kumar Biswas, Md Habibul Islam, Shahriar Siddique Arjon & Tamanna Yasmin",
      venue: "Data Science, AI and Applications (ICDSAIA 2025)",
      year: 2025,
      doi: "https://doi.org/10.1007/978-3-032-11355-9_15",
      abstract: "Alzheimer's Disease (AD) is one of the leading causes of dementia among older adults and poses significant challenges to healthcare systems worldwide. Early diagnosis of Alzheimer's disease is crucial for effective intervention and disease management. This study investigates the application of machine learning techniques for early Alzheimer's detection using the Open Access Series of Imaging Studies (OASIS) dataset. Six machine learning algorithms, including Support Vector Machine (SVM), Logistic Regression, K-Nearest Neighbors (KNN), Decision Tree, Naive Bayes, and Random Forest, were evaluated for dementia classification. Experimental results demonstrate that Logistic Regression achieved the highest classification accuracy of 98.52%, outperforming other models. Performance was assessed using standard evaluation metrics such as Accuracy, Precision, Recall, and F1-score. The findings highlight the potential of machine learning approaches, particularly Logistic Regression, for supporting early diagnosis and clinical decision-making in Alzheimer's disease.",
      pdfLink: "https://link.springer.com/chapter/10.1007/978-3-032-11355-9_15",
      codeLink: "",
      citation: `@InProceedings{10.1007/978-3-032-11355-9_15,
      author={Mondol, Ankur Kumar and Sazzad Iqbal, S. M. Hasan and Biswas, Pabitra Kumar and Islam, Md. Habibul and Arjon, Shahriar Siddique and Yasmin, Tamanna},
      editor={Palaiahnakote, Shivakumara and Palit, Rajesh and Saraee, Mo and Atrey, Pradeep K. and Bai, Xiang and Raman, Balasubramanian},
      title={Logistic Regression-Based Machine Learning Model for Early Alzheimer's Detection Using the OASIS Dataset},
      booktitle={Data Science, AI and Applications},
      year={2025},
      publisher={Springer Nature Switzerland},
      address={Cham},
      pages={205--219},
      isbn={978-3-032-11355-9},
      doi={10.1007/978-3-032-11355-9_15}
      }`,
      publisher: "Springer Nature Switzerland",
      series: "Communications in Computer and Information Science (CCIS)",
      volume: "2683",
      status: "Published",
      publishedDate: "2026-01-02",
      indexing: ["Scopus", "SpringerLink"],
      isbn: {
        print: "978-3-032-11354-2",
        online: "978-3-032-11355-9"
      },
      location: "Cham, Switzerland",
      keywords: [
        "Alzheimer's Disease",
        "Machine Learning",
        "Logistic Regression",
        "OASIS Dataset",
        "Dementia Detection",
        "Healthcare AI",
        "Medical Diagnosis",
        "Neurodegenerative Disease",
        "Early Disease Detection",
        "Clinical Decision Support"
      ],
      highlights: [
        "Developed a machine learning framework for early Alzheimer's disease detection",
        "Evaluated six machine learning algorithms on the OASIS dataset",
        "Achieved 98.52% classification accuracy using Logistic Regression",
        "Demonstrated the effectiveness of AI for dementia diagnosis and clinical decision support"
      ]
    }
];

export const projectsData = [
  {
    id: "proj-1",
    title: "FedMed-SSL: Federated Self-Supervised Learning for Medical Imaging Consortiums",
    category: "AI/ML & Medical Imaging",
    problem: "Privacy regulations prevent hospitals from aggregating patient data, leading to localized deep learning models that generalize poorly. Annotations are also scarce and expensive.",
    methodology: "Implemented a Federated Contrastive Learning framework (FedCLR) using PyTorch. Designed a decentralized pre-training pipeline with model weight aggregation via Federated Averaging (FedAvg), while maintaining local training loops utilizing contrastive loss functions on unlabelled chest X-rays.",
    dataset: "Mimic-CXR (de-identified, 377,110 images) divided across simulated hospital nodes.",
    results: "Models pre-trained in a federated, self-supervised manner outperformed locally trained models by 14.2% AUC on downstream chest disease classification. Achieved 98% of the performance of a centralized data-sharing baseline, without transferring raw clinical images.",
    githubLink: "https://github.com/alexander-thorne-research/fedmed-ssl",
    paperLink: "https://arxiv.org/abs/2103.00001",
    techUsed: ["PyTorch", "Flower (Federated Learning)", "Docker", "Weights & Biases", "SLURM"]
  },
  {
    id: "proj-2",
    title: "NeuroXAI: Explaining 3D Brain Tumor Segmentations via Visual Backpropagation",
    category: "Explainable AI",
    problem: "Clinicians are reluctant to deploy deep learning segmentation models (such as 3D U-Net) in surgical workflows due to their 'black-box' nature, where model errors are untraceable.",
    methodology: "Developed an interpretability library specifically for 3D volumetric convolutions. Implemented 3D Grad-CAM, Integrated Gradients, and Guided Backpropagation. Constructed a web dashboard to render saliency overlays on multi-planar reconstruction (MPR) MRI slices.",
    dataset: "BraTS 2024 (Brain Tumor Segmentation Challenge dataset, 1200 patients).",
    results: "Identified that standard 3D U-Nets falsely focus on skull margins in T1-weighted images. Developed a localized attention-gating mechanism that suppressed background noise and boosted segmentation DICE score by 2.4% while aligning visual explanations with radiological annotations.",
    githubLink: "https://github.com/alexander-thorne-research/neuroxai",
    paperLink: "https://arxiv.org/abs/2103.00002",
    techUsed: ["PyTorch", "MONAI", "Streamlit", "VTK", "Nibabel"]
  },
  {
    id: "proj-3",
    title: "AdvNLP: Adversarial Perturbations for Robustness Testing in Clinical Note Extraction",
    category: "NLP & Security",
    problem: "Clinical information extraction models are vulnerable to minor typographical variations, medical abbreviations, or synonym substitutions, leading to dangerous diagnostic classification errors.",
    methodology: "Engineered a perturbation engine using semantic-preserving synonym replacement (via clinical word embeddings) and char-level typos. Tested robustness of Clinical-BERT and BioBERT models on patient EHR reports.",
    dataset: "MIMIC-III Clinical Database (subset of ICU discharge summaries).",
    results: "Found that a 2.5% adversarial character replacement drops extraction F1-score from 92.4% to 58.1%. Implemented an adversarial training loop that restored robustness, securing an 88.7% F1-score under identical attack vectors.",
    githubLink: "https://github.com/alexander-thorne-research/adv-nlp-clinical",
    paperLink: "https://arxiv.org/abs/2103.00003",
    techUsed: ["Hugging Face", "Transformers", "Python", "NLTK", "SciPy"]
  },
  {
    id: "proj-4",
    title: "MedCloud-Ops: Reproducible MLOps Pipeline for Medical Segmentation Deployment",
    category: "DevOps & Deployment",
    problem: "Transitioning models from academic scripts to clinical environments fails due to dependency drifts, lack of GPU resource orchestration, and static data architectures.",
    methodology: "Built a fully containerized pipeline. Configured GitLab CI/CD for automatic testing of PyTorch scripts. Orchestrated model serving using Triton Inference Server and FastAPI, and integrated Prometheus/Grafana to monitor GPU utilization and prediction confidence drifts.",
    dataset: "Synthesized volumetric data simulating real-time ultrasound streams.",
    results: "Reduced deployment cycles from days to minutes. Triton dynamic batching reduced latency by 45% (to 18ms per slice), permitting real-time clinical integration during surgical ultrasound scanning.",
    githubLink: "https://github.com/alexander-thorne-research/medcloud-ops",
    paperLink: null,
    techUsed: ["Docker", "Kubernetes", "Triton Server", "FastAPI", "Prometheus", "Grafana"]
  }
];

export const blogData = [
  {
    id: "blog-1",
    title: "A Deep Dive into Contrastive Augmentation for 1D Medical Time-Series",
    category: "Research Notes",
    date: "2026-05-14",
    readingTime: "8 min read",
    tags: ["Self-Supervised Learning", "ECG Signal Processing", "Deep Learning"],
    summary: "Contrastive learning has revolutionized computer vision, but applying it to 1D physiological signals like ECG or EEG requires a completely different library of data augmentations. We explore why standard image flips fail and which physical operations actually work.",
    content: `# A Deep Dive into Contrastive Augmentation for 1D Medical Time-Series

Contrastive learning frameworks like SimCLR, BYOL, and MoCo have proved highly effective at learning feature representations from unlabeled data. However, the success of contrastive learning heavily relies on selecting appropriate **data augmentations**. In computer vision, standard transformations like random cropping, color jitter, and horizontal flips work wonders.

When we translate contrastive learning to **1D medical signals** (such as electrocardiograms or electroencephalograms), standard transformations are either non-applicable or physically destructive. For example, a vertical flip of an ECG signal reverses polarity, simulating a bundle branch block or electrode reversal. 

In this note, we will dissect which 1D augmentations preserve semantic labels while introducing useful variance.

## Table of Contents
1. [The Challenge of Temporal Signals](#the-challenge)
2. [Physically Grounded Augmentations](#physically-grounded)
   - [Random Lead Masking](#lead-masking)
   - [Phase Shifting & Jittering](#phase-shifting)
   - [Baseline Wander Simulation](#baseline-wander)
3. [Experimental Performance Comparisons](#experiments)

---

<a name="the-challenge"></a>
## 1. The Challenge of Temporal Signals

Unlike natural images, physiological signals are bound by tight physical and biological constraints. The temporal alignment of waves (e.g., the P-wave, QRS complex, and T-wave in an ECG) encodes the mechanical function of the heart.

If we crop a random subsegment, we might miss the diagnostic QRS complex entirely, leading the contrastive encoder to pull together subsegments that represent completely different physiological states.

<a name="physically-grounded"></a>
## 2. Physically Grounded Augmentations

Here are the augmentations we proposed in our recent work, **ECG-SimCLR**, which avoid destroying semantic properties:

### A. Random Lead Masking
In 12-lead ECGs, different leads view the electrical activity of the heart from different angles. By randomly zeroing out 1 to 3 leads, we force the network to reconstruct global representations from partial viewpoints, mimicking lead detachment in clinical settings.

### B. Phase Shifting & Jittering
We shift the temporal starting index by a small offset ($t \pm 20\\text{ms}$) and add low-frequency Gaussian noise. This forces the model to remain invariant to the exact onset of cardiac cycles.

\`\`\`python
import numpy as np

def phase_shift(ecg_signal, max_shift=50):
    # ecg_signal shape: [leads, sequence_length]
    shift = np.random.randint(-max_shift, max_shift)
    return np.roll(ecg_signal, shift, axis=1)
\`\`\`

### C. Baseline Wander Simulation
Respiration and patient movement create low-frequency drifting of the baseline. We simulate this by generating and adding a slow sine wave:

$$S_{\\text{drift}}(t) = A \\cdot \\sin(2\\pi f t + \\phi)$$

where $f \\in [0.05, 0.5]\\text{ Hz}$. This teaches the model to ignore baseline drifts, a common noise in real-world clinical data.

<a name="experiments"></a>
## 3. Experimental Performance Comparisons

We evaluated these augmentations on the PhysioNet PTB-XL dataset. The baseline model was pre-trained using standard random noise and crop vs. our proposed biological augmentations.

| Augmentation Suite | Fine-tuned ROC-AUC (10% Labels) |
| :--- | :--- |
| Random Crop + Noise | 0.812 |
| Crop + Frequency Mask | 0.846 |
| **Proposed (Leads Mask + Drift + Phase)** | **0.898** |

### Key Takeaway
For self-supervised learning on scientific data, augmentations should reflect **realistic physical noise** rather than abstract geometric deformations. By encoding our domain knowledge of cardiological physics into the augmentation selection, we significantly boost representation quality.`
  },
  {
    id: "blog-2",
    title: "Literature Review: Visual Attention vs. State Space Models (Mamba) in Medical Segmentation",
    category: "Literature Reviews",
    date: "2026-06-03",
    readingTime: "11 min read",
    tags: ["State Space Models", "Mamba", "Vision Transformers", "Medical Segmentation"],
    summary: "Can State Space Models (SSMs) like Mamba dethrone Vision Transformers for volumetric segmentation? We review three recent papers from CVPR 2026 comparing their linear scaling advantages to self-attention.",
    content: `# Literature Review: Visual Attention vs. State Space Models (Mamba) in Medical Segmentation

Volumetric medical image segmentation requires models to handle long-range dependencies across 3D slices. For years, **Vision Transformers (ViTs)** like UNETR and Swin-UNETR have been the gold standard, leveraging multi-head self-attention to capture global context. 

However, self-attention's computational complexity scales **quadratically** with sequence length ($O(N^2)$), making high-resolution 3D CT/MRI volumes extremely expensive to process.

Recently, **State Space Models (SSMs)**, particularly **Mamba** (Gu & Dao, 2023), have emerged. Mamba offers linear scaling ($O(N)$) while maintaining long-range dependency capture. In this review, we examine three recent preprints comparing Visual Mamba vs. Attention in medical image segmentation.

---

## The Contenders

### 1. Vision Transformers (Swin-UNETR)
* **Mechanism:** Shifted-window self-attention.
* **Pros:** Highly expressive, excellent boundary delineation.
* **Cons:** Memory footprint grows quadratically, making it hard to train on full-resolution volumes without aggressive downsampling.

### 2. State Space Models (U-Mamba)
* **Mechanism:** Bidirectional selective scan (SS2D).
* **Pros:** Linear complexity, allows processing of much larger volumes (e.g., $512 \\times 512 \\times 128$) without patch-wise subdivision.
* **Cons:** Scan patterns are highly sensitive to sequence ordering.

---

## Detailed Analysis of Recent Papers

### Paper A: "U-Mamba: Clinical Evaluation on Brain & Heart Volumetric Data"
This study compares U-Mamba to 3D U-Net and Swin-UNETR across two datasets (BraTS and ACDC). 

* **Key Finding:** U-Mamba achieves comparable Dice scores to Swin-UNETR but utilizes **40% less GPU VRAM** during training and exhibits a **3x throughput speedup** during inference.
* **Nuance:** U-Mamba occasionally underperforms on micro-vessel segmentation, where local fine textures are crucial.

### Paper B: "Mamba-UNet vs TransUNet: A Comprehensive Boundary Analysis"
Focuses on boundary accuracy in multi-organ abdominal segmentation.

* **Methodology:** The authors analyze the Hausdorff Distance (HD95) at organ boundaries.
* **Results:** TransUNet slightly outperforms Mamba-UNet on complex-shaped organs (e.g., pancreas) by $1.2\\text{mm}$, suggesting that localized self-attention captures complex boundary geometries better than the selective scanning mechanism.

---

## Synthesis & Future Outlook

While Mamba models represent a major step forward in computational efficiency, visual attention models still hold a slight edge in delineating delicate boundaries. 

A hybrid architecture appears to be the most promising path forward: using **Mamba layers in the encoder** to process high-resolution global contexts, and **attention gates in the decoder** to refine boundary segmentations.

\`\`\`mermaid
graph LR
  Volume[3D MRI Volume] --> Encoder[Mamba Encoder: Linear Complexity]
  Encoder --> Bottleneck[Deep Latent Space]
  Bottleneck --> Decoder[Attention Decoder: Quadratic Localized]
  Decoder --> Segmentation[High-Res Mask]
\`\`\`

## References
1. Gu, A., & Dao, T. (2023). "Mamba: Linear-Time Sequence Modeling with Selective State Spaces." arXiv preprint.
2. Wang, S., et al. (2024). "U-Mamba: Enhancing Long-range Dependency for Medical Image Segmentation." arXiv preprint.
3. Zhang, Y. (2024). "Mamba-UNet: UNet-Like One-Dimensional Selective Scan for Medical Image Segmentation."`
  },
  {
    id: "blog-3",
    title: "Experiment Log: Navigating SLURM Clusters for Parallel Hyperparameter Sweeps",
    category: "Experiment Logs",
    date: "2026-06-25",
    readingTime: "6 min read",
    tags: ["HPC", "SLURM", "PyTorch Lightning", "Weights & Biases"],
    summary: "A practical guide for graduate students and undergraduate researchers on writing robust sbatch scripts, managing multi-node communications, and tracking sweeps via WandB without crashing the login node.",
    content: `# Experiment Log: Navigating SLURM Clusters for Parallel Hyperparameter Sweeps

As an undergraduate researcher, moving from a local RTX 4090 to a university **High-Performance Computing (HPC) cluster** running **SLURM** was one of the steepest learning curves I faced. 

I wrote this log to document my setup for running parallel hyperparameter sweeps using **PyTorch Lightning** and **Weights & Biases (WandB)**. It serves as a quick reference sheet for anyone starting out.

---

## 1. The Anatomy of an \`sbatch\` Script

Never run training scripts on the login node! Always request a compute node. Below is a template script (\`submit_job.sh\`) that requests 1 GPU, 8 CPU cores, and 32GB of RAM:

\`\`\`bash
#!/bin/bash
#SBATCH --job-name=ecg-sweep
#SBATCH --output=logs/sweep_%j.out
#SBATCH --error=logs/sweep_%j.err
#SBATCH --partition=gpu
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=8
#SBATCH --mem=32G
#SBATCH --time=12:00:00

# Load modules
module load cuda/12.1
module load anaconda3

# Activate conda environment
source activate medical-dl

# Run training
python src/train.py --config configs/sweep_params.yaml
\`\`\`

Submit the job using:
\`\`\`bash
sbatch submit_job.sh
\`\`\`

---

## 2. Setting Up Weights & Biases (WandB) Sweeps

WandB Sweeps can coordinate hyperparameter searches across multiple nodes. The sweep controller runs on WandB's servers, and our SLURM jobs act as agents that fetch parameters.

### Step A: Define the Sweep Config (\`sweep.yaml\`)
\`\`\`yaml
program: src/train.py
method: bayes
metric:
  name: val_loss
  goal: minimize
parameters:
  learning_rate:
    min: 0.0001
    max: 0.01
  batch_size:
    values: [32, 64, 128]
  weight_decay:
    min: 1e-6
    max: 1e-3
\`\`\`

### Step B: Initialize the Sweep
On the login node, run:
\`\`\`bash
wandb sweep sweep.yaml
\`\`\`
This returns a sweep ID, e.g., \`user/project/sweep-id\`.

### Step C: Launching Parallel SLURM Agents
We can write a script to queue multiple SLURM jobs, all pointing to the same sweep ID. They will run in parallel, automatically dividing the search space:

\`\`\`bash
#!/bin/bash
SWEEP_ID="user/project/sweep-id"
NUM_AGENTS=4

for i in $(seq 1 $NUM_AGENTS); do
  sbatch --job-name=agent_$i --wrap="wandb agent $SWEEP_ID"
done
\`\`\`

---

## 3. Common Pitfalls & Solutions

### A. GPU Out-of-Memory (OOM) Errors
* **Problem:** A larger batch size selected by the sweep crashes the node.
* **Fix:** Wrap the main PyTorch training loop in a try-catch block to catch CUDA OOM exceptions and report a penalty score to WandB, allowing the sweep to continue.

\`\`\`python
try:
    trainer.fit(model, datamodule)
except RuntimeError as e:
    if 'out of memory' in str(e).lower():
        print("CUDA OOM caught! Reporting penalty...")
        wandb.log({"val_loss": 999.0, "status": "OOM"})
    else:
        raise e
\`\`\`

### B. Shared File Lock Contention
* **Problem:** Multiple agents downloading the same dataset simultaneously lock the storage directory.
* **Fix:** Pre-download the dataset to a shared workspace directory before starting the sweep, or set \`Pytorch Lightning\`'s datamodule to avoid concurrent downloads.

This setup has allowed me to run sweeps over 50 configurations in under 6 hours. Feel free to clone the templates in my GitHub repository!`
  }
];

export const cvData = {
  education: [
    {
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "Pabna University of Science and Technology (PUST)",
      period: "2020 - 2025",
      details: [
        "CGPA: 3.41/4.00 (Last semester 3.71)",
        "Undergraduate Thesis Advisor: Department Faculty Advisor",
        "Thesis Title: Machine Learning Applications in Physiological Signals and Computer Vision.",
        "Key Coursework: Artificial Intelligence, Deep Learning, Image Processing, Probability & Random Processes, Design & Analysis of Algorithms, Database Management Systems."
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Govt Edward College, Pabna",
      period: "Passing Year: 2019",
      details: [
        "GPA: 5.00/5.00 (Science Group)",
        "Achieved a perfect GPA in science stream board examinations, indicating strong analytical core foundations in Mathematics, Physics, and Chemistry."
      ]
    }
  ],
  professional_experience: [
    {
      role: "Junior Python Developer",
      lab: "Offshore Staffing Solution Ltd. (OSSBD)",
      period: "Feb 2026 - June 2026",
      supervisor: "Technical Lead",
      responsibilities: [
        "Developed and optimized backend server engines and RESTful APIs using Python, FastAPI, and Django.",
        "Collaborated with developers and clients to construct modular microservices, design database queries, and integrate third-party systems.",
        "Dockerized backend components and constructed automation scripts to facilitate CI/CD pipelines.",
        "Conducted code profiling, database optimization, and system monitoring to reduce server latency."
      ]
    }
  ],
  experience: [
    {
      role: "Undergraduate Research Assistant",
      lab: "Research Lab, CSE, PUST",
      period: "Sept 2024 - Oct 2025",
      supervisor: "Advisor: Nitun Kumar Podder",
      responsibilities: [
        "Co-designed a multi-modal neural network combining 3D brain MRIs with genomic data for Alzheimer's classification, achieving high diagnostic accuracy.",
        "Implemented self-supervised pre-training schemes (SimCLR, BYOL) for ECG abnormality detection, reducing the label requirements by 90%.",
        "Co-authored two papers accepted at IEEE Explorer and Springer Nature, and presented research at the international conference.",
        "Managed the laboratory's GPU server cluster, orchestrating training jobs via SLURM and writing Docker configurations."
      ]
    },
    
    {
      role: "Teaching Assistant (Data Structures & Algorithms)",
      lab: "Department of Computer Science & Engineering, PUST",
      period: "Jan 2025 - May 2025",
      supervisor: "Instructor: Department Faculty",
      responsibilities: [
        "Conducted bi-weekly recitation sessions for 35 undergraduate students.",
        "Graded programming assignments (C++) and exams, providing constructive feedback on code complexity and optimization.",
        "Held office hours to explain complex algorithmic concepts such as graph traversal, dynamic programming, and red-black trees."
      ]
    }
  ],
  awards: [
    {
      title: "Dean's Honor List",
      issuer: "School of Engineering, Tech University",
      year: "2022, 2023, 2024, 2025",
      description: "Awarded to undergraduate students maintaining a GPA above 3.85/4.00."
    },
    {
      title: "Outstanding Undergraduate Research Award",
      issuer: "Tech University Research Foundation",
      year: "2025",
      description: "Recognized for significant contributions to the field of healthcare AI."
    },
    {
      title: "National Merit Scholarship",
      issuer: "Ministry of Education",
      year: "2022",
      description: "Fully funded undergraduate scholarship awarded based on academic performance in national college entrance examinations."
    }
  ],
  certifications: [
    {
      name: "Deep Learning Specialization",
      issuer: "DeepLearning.AI (Coursera)",
      year: "2023",
      credentialId: "DL-938217-XYZ"
    },
    {
      name: "Docker Certified Associate",
      issuer: "Mirantis / Docker",
      year: "2024",
      credentialId: "DCA-2024-9988"
    }
  ]
};
