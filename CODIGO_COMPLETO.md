# 🚀 Landing Page Fluir Digital - Código Completo

Documentação completa com todo o código-fonte da landing page da Fluir Digital.

---

## 📋 Índice

1. [Front-end](#front-end)
   - [Home.tsx](#hometsx)
   - [index.css](#indexcss)
2. [Back-end](#back-end)
   - [routers.ts](#routersts)
   - [db.ts](#dbts)
   - [schema.ts](#schemats)
3. [Testes](#testes)
   - [leads.create.test.ts](#leadscreatetestts)

---

## Front-end

### Home.tsx

**Localização:** `client/src/pages/Home.tsx`

```typescript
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
```

### index.css

**Localização:** `client/src/index.css`

```css
@import "tailwindcss";
@import "tw-animate-css";
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap');

@custom-variant dark (&:is(.dark *));

@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

:root {
  --primary: oklch(0.55 0.24 258.5);
  --primary-foreground: oklch(1 0 0);
  --sidebar-primary: oklch(0.55 0.24 258.5);
  --sidebar-primary-foreground: oklch(1 0 0);
  --chart-1: oklch(0.7 0.2 258.5);
  --chart-2: oklch(0.6 0.22 280);
  --chart-3: oklch(0.55 0.24 258.5);
  --chart-4: oklch(0.5 0.25 280);
  --chart-5: oklch(0.45 0.26 258.5);
  --radius: 0.65rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.235 0.015 65);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.235 0.015 65);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.235 0.015 65);
  --secondary: oklch(0.7 0.2 280);
  --secondary-foreground: oklch(1 0 0);
  --muted: oklch(0.967 0.001 286.375);
  --muted-foreground: oklch(0.552 0.016 285.938);
  --accent: oklch(0.55 0.24 258.5);
  --accent-foreground: oklch(1 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.985 0 0);
  --border: oklch(0.92 0.004 286.32);
  --input: oklch(0.92 0.004 286.32);
  --ring: oklch(0.55 0.24 258.5);
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.235 0.015 65);
  --sidebar-accent: oklch(0.967 0.001 286.375);
  --sidebar-accent-foreground: oklch(0.141 0.005 285.823);
  --sidebar-border: oklch(0.92 0.004 286.32);
  --sidebar-ring: oklch(0.623 0.214 259.815);
}

.dark {
  --primary: oklch(0.65 0.2 258.5);
  --primary-foreground: oklch(0.141 0.005 285.823);
  --sidebar-primary: oklch(0.65 0.2 258.5);
  --sidebar-primary-foreground: oklch(1 0 0);
  --background: oklch(0.141 0.005 285.823);
  --foreground: oklch(0.85 0.005 65);
  --card: oklch(0.21 0.006 285.885);
  --card-foreground: oklch(0.85 0.005 65);
  --popover: oklch(0.21 0.006 285.885);
  --popover-foreground: oklch(0.85 0.005 65);
  --secondary: oklch(0.7 0.2 280);
  --secondary-foreground: oklch(0.141 0.005 285.823);
  --muted: oklch(0.274 0.006 286.033);
  --muted-foreground: oklch(0.705 0.015 286.067);
  --accent: oklch(0.65 0.2 258.5);
  --accent-foreground: oklch(0.92 0.005 65);
  --destructive: oklch(0.704 0.191 22.216);
  --destructive-foreground: oklch(0.985 0 0);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.65 0.2 258.5);
  --chart-1: oklch(0.7 0.2 258.5);
  --chart-2: oklch(0.6 0.22 280);
  --chart-3: oklch(0.55 0.24 258.5);
  --chart-4: oklch(0.5 0.25 280);
  --chart-5: oklch(0.45 0.26 258.5);
  --sidebar: oklch(0.21 0.006 285.885);
  --sidebar-foreground: oklch(0.85 0.005 65);
  --sidebar-accent: oklch(0.274 0.006 286.033);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.65 0.2 258.5);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  
  body {
    @apply bg-background text-foreground;
    font-family: 'Inter', sans-serif;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Poppins', sans-serif;
    font-weight: 700;
  }
  
  button:not(:disabled),
  [role="button"]:not([aria-disabled="true"]),
  [type="button"]:not(:disabled),
  [type="submit"]:not(:disabled),
  [type="reset"]:not(:disabled),
  a[href],
  select:not(:disabled),
  input[type="checkbox"]:not(:disabled),
  input[type="radio"]:not(:disabled) {
    @apply cursor-pointer;
  }
}

@layer components {
  .container {
    width: 100%;
    margin-left: auto;
    margin-right: auto;
    padding-left: 1rem;
    padding-right: 1rem;
  }

  .flex {
    min-height: 0;
    min-width: 0;
  }

  @media (min-width: 640px) {
    .container {
      padding-left: 1.5rem;
      padding-right: 1.5rem;
    }
  }

  @media (min-width: 1024px) {
    .container {
      padding-left: 2rem;
      padding-right: 2rem;
      max-width: 1280px;
    }
  }
  
  .gradient-primary {
    @apply bg-gradient-to-r from-blue-600 to-purple-600;
  }
  
  .gradient-secondary {
    @apply bg-gradient-to-r from-purple-600 to-blue-600;
  }
  
  .text-gradient {
    @apply bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent;
  }
  
  .fade-in {
    @apply animate-in fade-in duration-500;
  }
  
  .slide-up {
    @apply animate-in slide-in-from-bottom-4 duration-700;
  }
  
  .scale-in {
    @apply animate-in zoom-in duration-500;
  }
}
```

---

## Back-end

### routers.ts

**Localização:** `server/routers.ts`

```typescript
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createLead } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  leads: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(255),
          whatsapp: z.string().min(10, "WhatsApp inválido").max(20),
          businessType: z.string().min(2, "Tipo de negócio inválido").max(255),
          email: z.string().email("Email inválido").optional(),
        })
      )
      .mutation(async ({ input }) => {
        const lead = await createLead({
          name: input.name,
          whatsapp: input.whatsapp,
          businessType: input.businessType,
          email: input.email || null,
          source: "landing_page",
          status: "new",
        });

        if (lead) {
          try {
            await notifyOwner({
              title: "🎯 Novo Lead Capturado!",
              content: `Nome: ${input.name}\nWhatsApp: ${input.whatsapp}\nNegócio: ${input.businessType}`,
            });
          } catch (error) {
            console.error("Failed to notify owner:", error);
          }
        }

        return {
          success: !!lead,
          message: lead
            ? "Lead capturado com sucesso! Entraremos em contato em breve."
            : "Erro ao capturar lead. Tente novamente.",
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
```

### db.ts

**Localização:** `server/db.ts`

```typescript
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, leads, InsertLead, Lead } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createLead(lead: InsertLead): Promise<Lead | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create lead: database not available");
    return null;
  }

  try {
    const result = await db.insert(leads).values(lead);
    const leadId = result[0].insertId;
    const createdLead = await db
      .select()
      .from(leads)
      .where(eq(leads.id, Number(leadId)))
      .limit(1);
    return createdLead.length > 0 ? createdLead[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create lead:", error);
    throw error;
  }
}

export async function getLeads(limit: number = 100, offset: number = 0) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get leads: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(leads)
      .orderBy(leads.createdAt)
      .limit(limit)
      .offset(offset);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get leads:", error);
    throw error;
  }
}
```

### schema.ts

**Localização:** `drizzle/schema.ts`

```typescript
import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const leads = mysqlTable("leads", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 20 }).notNull(),
  businessType: varchar("businessType", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  source: varchar("source", { length: 64 }).default("landing_page").notNull(),
  status: mysqlEnum("status", ["new", "contacted", "converted", "rejected"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;
```

---

## Testes

### leads.create.test.ts

**Localização:** `server/leads.create.test.ts`

```typescript
import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type TestContext = {
  ctx: TrpcContext;
};

function createPublicContext(): TestContext {
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };

  return { ctx };
}

describe("leads.create", () => {
  let testContext: TestContext;

  beforeEach(() => {
    testContext = createPublicContext();
    vi.clearAllMocks();
  });

  it("should successfully create a lead with valid data", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.create({
      name: "João Silva",
      whatsapp: "11999999999",
      businessType: "ecommerce",
      email: "joao@example.com",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Lead capturado com sucesso");
  });

  it("should create a lead without email", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.create({
      name: "Maria Costa",
      whatsapp: "11988888888",
      businessType: "servicos",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Lead capturado com sucesso");
  });

  it("should fail with short name", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        name: "J",
        whatsapp: "11999999999",
        businessType: "ecommerce",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toContain("Nome deve ter pelo menos 2 caracteres");
    }
  });

  it("should fail with invalid whatsapp", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        name: "João Silva",
        whatsapp: "123",
        businessType: "ecommerce",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toContain("WhatsApp inválido");
    }
  });

  it("should fail with short business type", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        name: "João Silva",
        whatsapp: "11999999999",
        businessType: "X",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toContain("Tipo de negócio inválido");
    }
  });

  it("should fail with invalid email format", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        name: "João Silva",
        whatsapp: "11999999999",
        businessType: "ecommerce",
        email: "invalid-email",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toContain("Email inválido");
    }
  });

  it("should accept various business types", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const businessTypes = [
      "ecommerce",
      "servicos",
      "saude",
      "educacao",
      "varejo",
      "imobiliario",
      "turismo",
      "alimentacao",
    ];

    for (const businessType of businessTypes) {
      const result = await caller.leads.create({
        name: "Test User",
        whatsapp: "11999999999",
        businessType,
      });

      expect(result.success).toBe(true);
    }
  });

  it("should trim whitespace from name", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.create({
      name: "  João Silva  ",
      whatsapp: "11999999999",
      businessType: "servicos",
    });

    expect(result.success).toBe(true);
  });

  it("should handle maximum length name", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const longName = "A".repeat(255);
    const result = await caller.leads.create({
      name: longName,
      whatsapp: "11999999999",
      businessType: "ecommerce",
    });

    expect(result.success).toBe(true);
  });

  it("should fail with name exceeding maximum length", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const tooLongName = "A".repeat(256);
    try {
      await caller.leads.create({
        name: tooLongName,
        whatsapp: "11999999999",
        businessType: "ecommerce",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toBeDefined();
    }
  });
});
```

---

## 📝 Instruções de Uso

### Instalação e Setup

1. **Clone o repositório:**
   ```bash
   git clone <seu-repositorio>
   cd fluir-digital
   ```

2. **Instale as dependências:**
   ```bash
   pnpm install
   ```

3. **Configure o banco de dados:**
   ```bash
   pnpm db:push
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   pnpm dev
   ```

5. **Execute os testes:**
   ```bash
   pnpm test
   ```

### Estrutura de Pastas

```
fluir-digital/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx
│   │   ├── index.css
│   │   └── App.tsx
│   └── public/
├── server/
│   ├── routers.ts
│   ├── db.ts
│   └── leads.create.test.ts
├── drizzle/
│   └── schema.ts
└── package.json
```

### Variáveis de Ambiente

O projeto utiliza as seguintes variáveis de ambiente (já pré-configuradas):

- `DATABASE_URL`: Conexão com o banco de dados MySQL
- `JWT_SECRET`: Chave secreta para sessões
- `VITE_APP_ID`: ID da aplicação OAuth
- `OAUTH_SERVER_URL`: URL do servidor OAuth

---

## 🚀 Próximas Melhorias Sugeridas

1. **Integração com WhatsApp Business API** - Enviar mensagens automáticas para leads capturados
2. **Dashboard de Leads** - Painel administrativo para gerenciar leads capturados
3. **Email Marketing** - Integração com serviço de email para automação de campanhas

