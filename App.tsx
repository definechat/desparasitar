
import React, { useState, useEffect } from 'react';
import { QuizQuestion, QuizState, QuizStateType } from './types.ts';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Para começar, identifique seu perfil biológico:",
    subText: "Isso ajuda a calibrar a dosagem do protocolo.",
    options: [
      { id: 'm', label: 'Masculino' },
      { id: 'f', label: 'Feminino' }
    ],
    imagePrompt: "Cinematic medium shot, extremely realistic, middle-aged man and woman concerned, high medical aesthetics.",
    placeholderImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    text: "Você sente algum desses sintomas, seja sincero(a) !",
    subText: "Sua honestidade é fundamental para o diagnóstico do Saraiva de Melo.",
    options: [
      { id: 'sim_sintomas', label: "Sim ! Pelo menos um deles !" }
    ],
    imagePrompt: "Infographic style medical illustration showing various abdominal and digestive symptoms, high quality.",
    placeholderImage: "https://i.imgur.com/Ogf4xzy.png"
  },
  {
    id: 3,
    text: "Sua barriga costuma ficar 'estufada' ou dura (pochete dura)?",
    subText: "Mesmo sem comer muito, parece que há algo 'inflado' lá dentro.",
    options: [
      { id: 's1', label: 'Sim, parece uma gravidez' },
      { id: 's2', label: 'Fica inchada apenas à noite' },
      { id: 's3', label: 'Sinto gases e pressão interna' }
    ],
    imagePrompt: "Side profile photo of a person struggling with tight jeans, abdominal distension visible, hyper-realistic.",
    placeholderImage: "https://images.unsplash.com/photo-1515023115689-589c33041d3c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    text: "Você sente uma vontade incontrolável por doces, massas ou pães?",
    subText: "Atenção: Parasitas intestinais usam o açúcar como combustível e 'sequestram' seu cérebro.",
    options: [
      { id: 'g1', label: 'Sim, é um vício, perco o controle' },
      { id: 'g2', label: 'Sinto muita vontade após as refeições' },
      { id: 'g3', label: 'Consigo controlar, mas sempre penso nisso' }
    ],
    imagePrompt: "Macro photography of a hand reaching for a donut, intense focus, cinematic lighting.",
    placeholderImage: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    text: "Essas são as formas MAIS COMUNS de se infectar com parasitas, você se infectou com alguma delas?",
    subText: "Marque a opção que mais se aproxima da sua realidade.",
    options: [
      { id: 'i1', label: '🥩 Ingestão de carne vermelha ou frango' },
      { id: 'i2', label: '🐕 Contato com cachorros ou gatos com acesso a rua' },
      { id: 'i3', label: '💧 Ingestão de água que não foi filtrada' },
      { id: 'i4', label: '🏖️ Contato com areia da praia ou terra' },
      { id: 'i5', label: '🥬 Ingestão de salada ou vegetais' },
      { id: 'i6', label: '🦟 Picada por insetos' }
    ],
    imagePrompt: "Collage of common infection routes like water, pets, and raw food, realistic medical style.",
    placeholderImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    text: "Como está o seu nível de cansaço ao acordar?",
    subText: "Parasitas se alimentam de seus nutrientes durante o sono.",
    options: [
      { id: 'c1', label: 'Acordo mais cansado(a) do que quando deitei' },
      { id: 'c2', label: 'Sinto sono pesado durante o dia' },
      { id: 'c3', label: 'Meu nível de energia é normal' }
    ],
    imagePrompt: "Person sitting on bed edge looking profoundly exhausted, realistic textures, cinematic lighting.",
    placeholderImage: "https://images.unsplash.com/photo-1511974035430-5de47d3b95da?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 7,
    text: "Você sofre com rinite, gases ou coceira na pele/nariz?",
    subText: "Estes são sinais clássicos de que seu sistema imunológico está lutando contra invasores.",
    options: [
      { id: 'o1', label: 'Sim, frequentemente' },
      { id: 'o2', label: 'Apenas gases e inchaço' },
      { id: 'o3', label: 'Raramente tenho esses sintomas' }
    ],
    imagePrompt: "Close up of a person with allergic symptoms, medical realism, high detail.",
    placeholderImage: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 8,
    text: "Você sente episódios de névoa mental ou dificuldade de concentração?",
    subText: "As toxinas liberadas por parasitas afetam diretamente o sistema nervoso central.",
    options: [
      { id: 'n1', label: 'Sim, me sinto "perdido(a)" às vezes' },
      { id: 'n2', label: 'Minha memória falha com frequência' },
      { id: 'n3', label: 'Não sinto alteração mental' }
    ],
    imagePrompt: "A person looking confused in a workspace, mental fog visualization, realistic.",
    placeholderImage: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 9,
    text: "Como você descreveria a qualidade da sua pele e cabelos ultimamente?",
    subText: "A má absorção de nutrientes causada por parasitas reflete na sua aparência externa.",
    options: [
      { id: 'p1', label: 'Pele opaca e unhas/cabelos quebradiços' },
      { id: 'p2', label: 'Tenho muitas olheiras e pareço envelhecido(a)' },
      { id: 'p3', label: 'Aparência saudável' }
    ],
    imagePrompt: "Close up of skin and hair detail, showing signs of aging and lack of nutrients.",
    placeholderImage: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 10,
    text: "Já tomou antibióticos ou remédios para o estômago no último ano?",
    subText: "Esses medicamentos destroem a flora boa e deixam o caminho livre para parasitas.",
    options: [
      { id: 'h1', label: 'Sim, usei recentemente' },
      { id: 'h2', label: 'Tomei há alguns meses' },
      { id: 'h3', label: 'Não fez uso de medicamentos fortes' }
    ],
    imagePrompt: "Medical blister pack of pills, pharmaceutical aesthetic, realistic.",
    placeholderImage: "https://images.unsplash.com/photo-1471864190281-ad5fe9bb0724?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 11,
    text: "Sente pontadas ou desconforto abdominal após comer?",
    subText: "Invasores costumam se 'agitar' quando novos alimentos entram no sistema.",
    options: [
      { id: 'd1', label: 'Sim, sinto dores e cólicas' },
      { id: 'd2', label: 'Apenas uma sensação de peso excessivo' },
      { id: 'd3', label: 'Digestão tranquila' }
    ],
    imagePrompt: "Person clutching stomach in pain at a table, cinematic lighting, realistic.",
    placeholderImage: "https://images.unsplash.com/photo-1504151932400-72d4384f04b3?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 12,
    text: "Quantas vezes você já tentou emagrecer e a barriga continuou lá?",
    subText: "Dietas não funcionam se o problema for biológico e não calórico.",
    options: [
      { id: 'f1', label: 'Já tentei de tudo e nada funciona' },
      { id: 'f2', label: 'Emagreço o rosto, mas a barriga não' },
      { id: 'f3', label: 'Estou tentando pela primeira vez' }
    ],
    imagePrompt: "Woman on scale in bathroom, frustrated expression, realistic textures.",
    placeholderImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 13,
    text: "Você estaria disposto(a) a seguir um ritual de 7 dias para limpar seu organismo?",
    subText: "O protocolo requer apenas 15 minutos do seu dia.",
    options: [
      { id: 'y1', label: 'Sim, estou 100% comprometido(a)' },
      { id: 'y2', label: 'Sim, se não for muito difícil' },
      { id: 'y3', label: 'Não tenho certeza' }
    ],
    imagePrompt: "Fresh glass of water with lemon, laboratory setting, clean medical aesthetic.",
    placeholderImage: "https://images.unsplash.com/photo-1550505393-fa7b6f3ec946?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 14,
    text: "Última análise: Se houvesse um 'Hóspede Secreto' sugando sua energia agora, você gostaria de removê-lo hoje?",
    subText: "Sua resposta final define a urgência do seu protocolo.",
    options: [
      { id: 'z1', label: 'SIM, quero removê-lo imediatamente!' },
      { id: 'z2', label: 'Preciso ver como funciona primeiro' }
    ],
    imagePrompt: "Medical 3D render of intestinal micro-world, gold and blue lighting.",
    placeholderImage: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop"
  }
];

const LOADING_PHASES = [
  "Analisando marcadores de inflamação abdominal...",
  "Cruzando sintomas com o índice de bio-contaminação...",
  "Calculando taxa de expulsão parasitária estimada...",
  "Identificando o 'Hóspede Secreto' no seu organismo...",
  "Finalizando diagnóstico clínico personalizado..."
];

const CHECKOUT_URL = "https://pay.lowify.com.br/checkout?product_id=UYa4qH";

export default function App() {
  const [step, setStep] = useState<QuizStateType>(QuizState.START);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [loadingTextIdx, setLoadingTextIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const currentQuestion = QUESTIONS[currentQuestionIdx];

  const handleStart = () => setStep(QuizState.QUESTIONS);

  const handleAnswer = () => {
    if (currentQuestionIdx < QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setProgress(((currentQuestionIdx + 1) / QUESTIONS.length) * 100);
    } else {
      setProgress(100);
      setStep(QuizState.LOADING);
    }
  };

  useEffect(() => {
    if (step === QuizState.LOADING) {
      const interval = setInterval(() => {
        setLoadingTextIdx(prev => {
          if (prev < LOADING_PHASES.length - 1) return prev + 1;
          clearInterval(interval);
          setTimeout(() => setStep(QuizState.RESULT), 1000);
          return prev;
        });
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [step]);

  // Se por algum motivo as questões não carregarem ou o índice estourar
  if (step === QuizState.QUESTIONS && !currentQuestion) {
    return <div className="min-h-screen bg-black flex items-center justify-center text-white">Carregando diagnóstico...</div>;
  }

  return (
    <div className={`min-h-screen flex flex-col items-center p-4 relative overflow-x-hidden ${step === QuizState.SALES ? 'bg-white' : 'bg-black justify-center'}`}>
      
      {/* Background for Quiz Steps */}
      {step !== QuizState.SALES && (
        <div 
          className="absolute inset-0 z-0 transition-all duration-1000 ease-in-out opacity-20 scale-110 blur-sm"
          style={{ 
            backgroundImage: `url(${step === QuizState.QUESTIONS && currentQuestionIdx === 1 ? currentQuestion.placeholderImage : 'https://images.unsplash.com/photo-1579154235820-043306560867?q=80&w=1200&auto=format&fit=crop'})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
      )}
      
      {/* Main Container */}
      <main className={`relative z-10 w-full ${step === QuizState.SALES ? 'max-w-4xl' : 'max-w-xl'}`}>
        
        {/* HEADER LOGO */}
        <div className="flex justify-center mb-8">
          <img 
            src="https://i.imgur.com/IVQNZ6B.jpeg" 
            alt="Logo Protocolo" 
            className="w-full max-w-[320px] h-auto rounded-2xl shadow-xl border-2 border-white/20"
          />
        </div>

        {step === QuizState.START && (
          <div className="glass-card rounded-3xl p-8 text-center shadow-2xl border-t-4 border-red-600 animate-fade-in">
            <h1 className="text-3xl font-extrabold text-red-600 mb-4 leading-tight uppercase">
              ALERTA: Sua "Pochete" pode ser um Ninho Parasitário
            </h1>
            <p className="text-gray-700 text-lg mb-8">
              Cientistas descobriram que 87% das pessoas com mais de 40 anos sofrem com o <strong>"Hóspede Secreto"</strong> que causa inchaço, fadiga e vício em doces.
            </p>
            <button 
              onClick={handleStart}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl text-xl transition-all shadow-lg active:scale-95 animate-bounce"
            >
              INICIAR DIAGNÓSTICO GRATUITO
            </button>
          </div>
        )}

        {step === QuizState.QUESTIONS && (
          <div className="glass-card rounded-3xl p-6 md:p-8 shadow-2xl border-b-4 border-green-600 animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
               <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-green-600 h-full transition-all duration-500" 
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-xs font-bold text-green-700">{Math.round(progress)}%</span>
            </div>

            <div className="text-center mb-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Pergunta {currentQuestionIdx + 1} de {QUESTIONS.length}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-2 leading-tight">
              {currentQuestion.text}
            </h2>
            {currentQuestion.subText && (
              <p className="text-slate-500 mb-6 italic text-sm md:text-base border-l-4 border-green-500 pl-4">
                {currentQuestion.subText}
              </p>
            )}

            {/* Imagem mostrada apenas na segunda pergunta (índice 1) */}
            {currentQuestionIdx === 1 && currentQuestion.placeholderImage && (
              <div className="w-full h-auto max-h-[350px] rounded-2xl overflow-hidden mb-6 shadow-md border-2 border-gray-100 bg-white">
                <img 
                  src={currentQuestion.placeholderImage} 
                  alt="Sintomas" 
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <div className="flex flex-col gap-3">
              {currentQuestion.options.map(option => (
                <button
                  key={option.id}
                  onClick={handleAnswer}
                  className="w-full text-left p-4 md:p-5 bg-green-600 hover:bg-green-700 rounded-2xl transition-all flex items-center justify-between active:scale-[0.98] shadow-lg group"
                >
                  <span className="text-base md:text-lg font-bold text-white group-hover:scale-[1.01] transition-transform">
                    {option.label}
                  </span>
                  <div className="w-6 h-6 rounded-full border-2 border-white/50 bg-white/10" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === QuizState.LOADING && (
          <div className="glass-card rounded-3xl p-12 text-center shadow-2xl animate-fade-in">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 border-4 border-gray-200 rounded-full" />
              <div className="absolute inset-0 border-4 border-green-600 rounded-full border-t-transparent animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4 h-16">{LOADING_PHASES[loadingTextIdx]}</h2>
          </div>
        )}

        {step === QuizState.RESULT && (
          <div className="glass-card rounded-3xl p-8 shadow-2xl text-center border-t-8 border-red-600 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-full font-bold text-sm mb-6 uppercase animate-pulse">
              Diagnóstico: Bio-Contaminação Crônica Detectada
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-6 leading-tight">
              Seu Abdômen está sendo <span className="text-red-600 underline">Devorado por Dentro</span>
            </h2>
            
            <div className="text-left space-y-4 mb-8 text-slate-700 leading-relaxed">
              <p className="text-lg">
                O cruzamento de seus marcadores biológicos revelou algo alarmante: você possui uma <strong>Contaminação por Bio-Invasores de Nível 3</strong>.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">●</span>
                  Sua "Pochete Dura" não é gordura localizada, é o <strong>edema inflamatório</strong> causado pelos parasitas.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">●</span>
                  Seu vício em doces é uma <strong>ordem neuro-biológica</strong> enviada pelo invasor para alimentar a colônia.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">●</span>
                  Seu cansaço crônico é o resultado do <strong>roubo nutricional</strong> contínuo no seu intestino.
                </li>
              </ul>
              <p className="font-bold border-l-4 border-red-600 pl-4 py-2 bg-red-50 text-red-800 text-sm md:text-base">
                Atenção: O Saraiva de Melo liberou uma apresentação exclusiva que revela o ritual de 7 dias para expulsar esses hóspedes e murchar a barriga estufada.
              </p>
            </div>

            <button 
              className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-5 rounded-2xl text-2xl shadow-xl transition-all animate-pulse"
              onClick={() => setStep(QuizState.SALES)}
            >
              LIBERAR ACESSO À APRESENTAÇÃO
            </button>
            <p className="mt-4 text-xs text-slate-400">Assista imediatamente, o vídeo pode sair do ar a qualquer momento.</p>
          </div>
        )}

        {step === QuizState.SALES && (
          <div className="py-8 animate-fade-in">
            <header className="text-center mb-10 px-4">
              <h1 className="text-3xl md:text-5xl font-black text-red-600 leading-tight mb-4 uppercase tracking-tighter">
                O Hóspede Secreto e Repugnante Dentro do Seu Corpo Que Se Alimenta da Sua Energia e "Trava" Sua Queima de Gordura
              </h1>
              <p className="text-slate-600 font-bold text-lg">Com Saraiva de Melo, Fitoterapeuta e Especialista em Saúde Intestinal</p>
            </header>

            <div className="mb-8">
              <img 
                src="https://i.imgur.com/Hk7UIEz.jpeg" 
                alt="Apresentação Oficial" 
                className="w-full h-auto rounded-3xl shadow-2xl border-4 border-gray-100"
              />
            </div>

            <div className="flex justify-center mb-16">
              <a 
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-md bg-green-500 hover:bg-green-600 text-white font-black py-6 rounded-2xl text-2xl shadow-[0_10px_0_0_rgba(22,163,74,1)] transition-all active:translate-y-2 active:shadow-none uppercase text-center block"
              >
                PEGAR MEU PROTOCOLO
              </a>
            </div>

            <section className="mb-12">
              <h2 className="text-4xl font-black text-green-700 text-center mb-8">Bônus <span className="text-slate-800">Especiais</span></h2>
              <div className="space-y-4">
                <div className="bg-green-50 border-2 border-green-200 p-6 rounded-2xl flex items-center gap-6 shadow-sm">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-10 h-10 invert" alt="WhatsApp" />
                  </div>
                  <p className="text-xl font-bold text-green-800">O whatsapp pessoal do Saraiva de Melo para tirar dúvidas.</p>
                </div>
                <div className="bg-green-50 border-2 border-green-200 p-6 rounded-2xl flex items-center gap-6 shadow-sm">
                   <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  </div>
                  <p className="text-xl font-bold text-green-800">Comunidade no whatsapp com outros pacientes acompanhados.</p>
                </div>
              </div>
            </section>

            <section className="mb-16">
              <h2 className="text-3xl font-black text-slate-800 text-center mb-8 uppercase">Bônus <span className="text-red-600">EXCLUSIVOS DE HOJE</span></h2>
              <div className="space-y-4">
                {[
                  "A maneira mais saudável para lavar os seus alimentos.",
                  "Como identificar os perigosos parasitas cerebrais e removê-los.",
                  "Manual de Chás & Sucos \"Limpa-Tudo\""
                ].map((item, idx) => (
                  <div key={idx} className="bg-red-50 border-2 border-red-200 p-6 rounded-2xl flex items-center gap-6 shadow-sm">
                    <div className="w-12 h-12 border-4 border-red-600 rounded-full flex items-center justify-center text-red-600">
                      <svg className="w-8 h-8 fill-current" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                    </div>
                    <p className="text-xl font-bold text-red-900">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="text-center py-12 px-8 bg-gray-50 rounded-[3rem] mb-16 border-2 border-dashed border-gray-300">
              <img src="https://i.imgur.com/P7uHT4H.png" alt="Garantia" className="w-72 mx-auto mb-6" />
              <h3 className="text-3xl font-black text-slate-900 mb-4">Garantia Blindada de 7 Dias</h3>
              <p className="text-slate-600 max-w-xl mx-auto text-lg italic">
                "Você não tem risco nenhum. Se em 7 dias você não sentir seu abdômen desinflamar, eu devolvo cada centavo."
              </p>
            </section>

            <div className="text-center py-10">
               <a 
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-xl bg-green-500 hover:bg-green-600 text-white font-black py-8 rounded-2xl text-3xl shadow-[0_12px_0_0_rgba(22,163,74,1)] transition-all active:translate-y-2 active:shadow-none uppercase tracking-tighter mb-4 text-center block"
              >
                PEGAR MEU PROTOCOLO AGORA
              </a>
              <p className="text-gray-500 text-sm">Site Seguro - Criptografia de Ponta a Ponta</p>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-12 mb-8 text-center w-full max-w-4xl border-t border-gray-100 pt-8 opacity-40">
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">
          Este site não faz parte do Google Inc ou do Facebook Inc.
        </p>
      </footer>
    </div>
  );
}
