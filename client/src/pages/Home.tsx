import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { ArrowRight, CheckCircle, TrendingUp, Users, MessageSquare, Zap, Award, Heart } from "lucide-react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    businessType: "",
    email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const createLeadMutation = trpc.leads.create.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBusinessTypeChange = (value: string) => {
    setFormData((prev) => ({ ...prev, businessType: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.whatsapp || !formData.businessType) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await createLeadMutation.mutateAsync({
        name: formData.name,
        whatsapp: formData.whatsapp,
        businessType: formData.businessType,
        email: formData.email || undefined,
      });

      if (result.success) {
        toast.success(result.message);
        setFormData({ name: "", whatsapp: "", businessType: "", email: "" });
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Erro ao enviar formulário. Tente novamente.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="font-bold text-lg text-gray-900">Fluir Digital</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#solucao" className="text-gray-600 hover:text-gray-900 transition">Solução</a>
            <a href="#diferenciais" className="text-gray-600 hover:text-gray-900 transition">Diferenciais</a>
            <a href="#prova-social" className="text-gray-600 hover:text-gray-900 transition">Resultados</a>
            <a href="#formulario" className="text-gray-600 hover:text-gray-900 transition">Contato</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 -z-10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10" />

        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Seu negócio <span className="text-gradient">invisível no digital?</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Pequenas empresas que vendem pouco online precisam de mais que posts aleatórios. Precisam de uma estratégia que converte visitantes em clientes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg h-14 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all"
                  onClick={() => document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Quero vender mais no digital <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Sem compromisso</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Resposta em 24h</span>
                </div>
              </div>
            </div>

            <div className="relative animate-in fade-in slide-in-from-right-8 duration-700">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-8 h-8" />
                    <span className="text-2xl font-bold">+340%</span>
                  </div>
                  <p className="text-blue-100">Aumento médio de leads em 3 meses</p>
                </div>
                <div className="mt-8 space-y-3 border-t border-blue-400 pt-8">
                  <div className="flex justify-between">
                    <span>Mídias Sociais</span>
                    <span className="font-bold">✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tráfego Pago</span>
                    <span className="font-bold">✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Landing Pages</span>
                    <span className="font-bold">✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Atendimento 24/7</span>
                    <span className="font-bold">✓</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problema Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">O Problema</h2>
            <p className="text-xl text-gray-600">
              Você já se viu nessa situação?
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-8">
              <Card className="p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
                <Users className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="font-bold text-lg mb-2">Invisível no Digital</h3>
                <p className="text-gray-600">Seus concorrentes aparecem no Google e Facebook, mas você não.</p>
              </Card>

              <Card className="p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
                <TrendingUp className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="font-bold text-lg mb-2">Anúncios que não convertem</h3>
                <p className="text-gray-600">Gasta dinheiro em publicidade, mas não vê resultado em vendas.</p>
              </Card>

              <Card className="p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
                <Zap className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="font-bold text-lg mb-2">Redes sociais sem estratégia</h3>
                <p className="text-gray-600">Posts aleatórios que não geram leads nem vendas.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Solução Section */}
      <section id="solucao" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">A Solução Fluir Digital</h2>
            <p className="text-xl text-gray-600">
              Um método integrado que une estratégia, criatividade e tecnologia para gerar vendas reais.
            </p>
          </div>

          {/* Método Integrado */}
          <div className="max-w-5xl mx-auto mb-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
              {[
                { num: "1", label: "Estratégia" },
                { num: "2", label: "Conteúdo" },
                { num: "3", label: "Tráfego" },
                { num: "4", label: "Conversão" },
                { num: "5", label: "Atendimento" },
              ].map((step, idx) => (
                <div key={idx} className="flex items-center w-full md:w-auto">
                  <div className="flex flex-col items-center flex-1 md:flex-none">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-2">
                      {step.num}
                    </div>
                    <p className="text-sm font-semibold text-gray-700">{step.label}</p>
                  </div>
                  {idx < 4 && (
                    <ArrowRight className="hidden md:block w-6 h-6 text-gray-300 mx-4" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Serviços Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-0 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <MessageSquare className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Mídias Sociais</h3>
              <p className="text-gray-600 mb-4">
                Estratégia completa no Instagram, TikTok e Facebook. Conteúdo que atrai, engaja e converte seu público-alvo em clientes.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Planejamento de conteúdo
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Criação de posts e reels
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Gestão de comunidade
                </li>
              </ul>
            </Card>

            <Card className="p-8 border-0 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                <TrendingUp className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Tráfego Pago</h3>
              <p className="text-gray-600 mb-4">
                Campanhas estratégicas no Google Ads e Meta Ads. Cada real investido retorna em leads qualificados e vendas.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Google Ads otimizado
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Meta Ads (Facebook/Instagram)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Análise e otimização contínua
                </li>
              </ul>
            </Card>

            <Card className="p-8 border-0 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <Zap className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Landing Pages</h3>
              <p className="text-gray-600 mb-4">
                Páginas de alta conversão criadas especificamente para seu negócio. Design profissional que vende.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Design responsivo
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Otimizado para conversão
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Integração com CRM
                </li>
              </ul>
            </Card>

            <Card className="p-8 border-0 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                <Users className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Atendimento Qualificado</h3>
              <p className="text-gray-600 mb-4">
                Suporte via WhatsApp e CRM integrado. Seus leads são acompanhados até virar cliente.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Atendimento 24/7
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  CRM integrado
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Follow-up automático
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section id="diferenciais" className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Por que escolher a Fluir Digital?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Atendimento Humano</h3>
              <p className="text-gray-600">
                Você fala com pessoas reais, não com chatbots. Seu negócio é único e merece atenção personalizada.
              </p>
            </Card>

            <Card className="p-8 border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <Award className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Foco em Resultados</h3>
              <p className="text-gray-600">
                Não contamos curtidas nem comentários. Contamos leads, vendas e ROI. Seu crescimento é nosso sucesso.
              </p>
            </Card>

            <Card className="p-8 border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Comunicação Clara</h3>
              <p className="text-gray-600">
                Relatórios mensais detalhados, sem jargão técnico. Você entende exatamente o que está acontecendo.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Prova Social Section */}
      <section id="prova-social" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Resultados Reais de Clientes</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Carlos Silva",
                business: "E-commerce de Moda",
                result: "+280% de vendas",
                time: "em 4 meses",
                quote: "A Fluir Digital transformou meu negócio. Saí de 2-3 vendas por dia para 8-10. Recomendo muito!"
              },
              {
                name: "Marina Costa",
                business: "Consultório Odontológico",
                result: "+150 agendamentos",
                time: "em 3 meses",
                quote: "Finalmente consegui preencher minha agenda. O atendimento via WhatsApp foi perfeito."
              },
              {
                name: "João Ferreira",
                business: "Agência de Viagens",
                result: "+420% de leads",
                time: "em 5 meses",
                quote: "Não acreditava que era possível crescer assim. Agora preciso contratar mais pessoas!"
              }
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
                <div className="border-t pt-4">
                  <p className="font-bold text-lg text-gradient">{testimonial.result}</p>
                  <p className="text-sm text-gray-600">{testimonial.time}</p>
                  <p className="font-semibold text-gray-900 mt-2">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.business}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário Section */}
      <section id="formulario" className="py-20 md:py-32 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Pronto para crescer?</h2>
              <p className="text-xl text-blue-100">
                Deixe seus dados que entraremos em contato em até 24 horas com uma proposta personalizada.
              </p>
            </div>

            <Card className="p-8 md:p-12 border-0 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Seu Nome *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="João Silva"
                    className="h-12 text-base"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    WhatsApp *
                  </label>
                  <Input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    placeholder="(11) 99999-9999"
                    className="h-12 text-base"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Tipo de Negócio *
                  </label>
                  <Select value={formData.businessType} onValueChange={handleBusinessTypeChange}>
                    <SelectTrigger className="h-12 text-base">
                      <SelectValue placeholder="Selecione seu tipo de negócio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ecommerce">E-commerce</SelectItem>
                      <SelectItem value="servicos">Serviços</SelectItem>
                      <SelectItem value="saude">Saúde (Consultório, Clínica)</SelectItem>
                      <SelectItem value="educacao">Educação</SelectItem>
                      <SelectItem value="varejo">Varejo</SelectItem>
                      <SelectItem value="imobiliario">Imobiliário</SelectItem>
                      <SelectItem value="turismo">Turismo</SelectItem>
                      <SelectItem value="alimentacao">Alimentação</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email (opcional)
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seu@email.com"
                    className="h-12 text-base"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg h-14 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                  {isSubmitting ? "Enviando..." : "Quero crescer no digital"}
                </Button>

                <p className="text-center text-sm text-gray-600">
                  ✓ Sem compromisso • ✓ Resposta em 24h • ✓ Proposta personalizada
                </p>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">F</span>
                </div>
                <span className="font-bold text-white">Fluir Digital</span>
              </div>
              <p className="text-sm">Transformando pequenas empresas em máquinas de vendas digitais.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Serviços</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#solucao" className="hover:text-white transition">Mídias Sociais</a></li>
                <li><a href="#solucao" className="hover:text-white transition">Tráfego Pago</a></li>
                <li><a href="#solucao" className="hover:text-white transition">Landing Pages</a></li>
                <li><a href="#solucao" className="hover:text-white transition">Atendimento</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#diferenciais" className="hover:text-white transition">Sobre</a></li>
                <li><a href="#prova-social" className="hover:text-white transition">Resultados</a></li>
                <li><a href="#formulario" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contato</h4>
              <ul className="space-y-2 text-sm">
                <li>WhatsApp: (11) 99999-9999</li>
                <li>Email: contato@fluirdigital.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 Fluir Digital. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
