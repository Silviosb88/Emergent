import React, { useState } from 'react';
import { Mail, Heart, Target, Eye, Lightbulb, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';
import { handleContactSubmit } from '../utils/mock';

const Portfolio = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const result = await handleContactSubmit(formData);
    
    if (result.success) {
      toast({
        title: "Mensagem enviada!",
        description: "Obrigado pelo contato. Responderei em breve.",
      });
      setFormData({ nome: '', email: '', mensagem: '' });
    } else {
      toast({
        title: "Erro ao enviar",
        description: "Por favor, tente novamente mais tarde.",
        variant: "destructive"
      });
    }
    
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const valores = [
    { icon: Heart, title: 'Ética', description: 'Agir com integridade e transparência em todas as ações' },
    { icon: Heart, title: 'Empatia', description: 'Compreender e valorizar as necessidades de cada pessoa' },
    { icon: Target, title: 'Responsabilidade', description: 'Compromisso com impacto social positivo' },
    { icon: Lightbulb, title: 'Inovação', description: 'Buscar soluções criativas para desafios sociais' },
    { icon: Heart, title: 'Acessibilidade', description: 'Tornar a tecnologia acessível para todos' },
    { icon: Target, title: 'Colaboração', description: 'Trabalhar em conjunto para transformação social' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800">Portfólio</h1>
            <ul className="flex gap-8">
              <li><a href="#sobre" className="text-slate-600 hover:text-slate-900 transition-colors">Sobre</a></li>
              <li><a href="#missao" className="text-slate-600 hover:text-slate-900 transition-colors">Missão</a></li>
              <li><a href="#visao" className="text-slate-600 hover:text-slate-900 transition-colors">Visão</a></li>
              <li><a href="#valores" className="text-slate-600 hover:text-slate-900 transition-colors">Valores</a></li>
              <li><a href="#contato" className="text-slate-600 hover:text-slate-900 transition-colors">Contato</a></li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-blue-50 rounded-full text-blue-700 text-sm font-medium">
            Tecnologia com Propósito
          </div>
          <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Inovação, Inclusão e <br />
            <span className="text-blue-600">Cidadania Digital</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Aproximando a inteligência artificial das pessoas através da educação, 
            ética e responsabilidade social.
          </p>
        </div>
      </section>

      {/* Sobre Mim */}
      <section id="sobre" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Sobre Mim</h3>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                Sou uma pessoa com formação em tecnologia e forte interesse em inclusão social e inovação ética. 
                Trabalho para aproximar a inteligência artificial das pessoas, promovendo o uso responsável das 
                ferramentas digitais e criando materiais educativos que incentivem a autonomia, o aprendizado 
                contínuo e a participação cidadã.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Missão */}
      <section id="missao" className="py-20 px-6 bg-slate-50">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">Missão</h3>
              <p className="text-lg text-slate-700 leading-relaxed">
                Promover inclusão, acessibilidade e cidadania por meio do conhecimento e da tecnologia, 
                utilizando a inteligência artificial como instrumento de transformação social.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visão */}
      <section id="visao" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
                <Eye className="w-8 h-8 text-emerald-600" />
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">Visão</h3>
              <p className="text-lg text-slate-700 leading-relaxed">
                Ser reconhecido por unir inovação tecnológica, empatia e compromisso social, contribuindo 
                para uma sociedade mais justa, acessível e consciente do papel da tecnologia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section id="valores" className="py-20 px-6 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Valores</h3>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {valores.map((valor, index) => {
              const IconComponent = valor.icon;
              return (
                <Card key={index} className="border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">{valor.title}</h4>
                    <p className="text-slate-600">{valor.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Entre em Contato</h3>
            <p className="text-lg text-slate-600">Vamos conversar sobre tecnologia, inclusão e transformação social</p>
          </div>
          
          <Card className="border-slate-200 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-8 p-4 bg-blue-50 rounded-lg">
                <Mail className="w-5 h-5 text-blue-600" />
                <a href="mailto:silviosb2030@gmail.com" className="text-blue-700 font-medium hover:text-blue-800 transition-colors">
                  silviosb2030@gmail.com
                </a>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-slate-700 mb-2">
                    Nome
                  </label>
                  <Input
                    id="nome"
                    name="nome"
                    type="text"
                    placeholder="Seu nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    E-mail
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-medium text-slate-700 mb-2">
                    Mensagem
                  </label>
                  <Textarea
                    id="mensagem"
                    name="mensagem"
                    placeholder="Escreva sua mensagem..."
                    value={formData.mensagem}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={loading}
                >
                  {loading ? 'Enviando...' : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} - Tecnologia, Inclusão e Cidadania Digital
          </p>
          <p className="text-sm mt-2 text-slate-400">
            Construído com propósito e compromisso social
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;