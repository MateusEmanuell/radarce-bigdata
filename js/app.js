// ==========================================================================
// DATASETS: RADARES & ACIDENTES (DADOS DO CEARÁ)
// ==========================================================================

let RADARES = [
    {
        "id": "RAD-CE-001",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "localizacao": "Próximo ao Shopping Via Sul",
        "lat": -3.7915,
        "lng": -38.4795,
        "velocidade_limite": 60,
        "multas_anuais": 16151,
        "faturamento_estimado": 3149445,
        "acidentes_3anos": 2,
        "obitos_3anos": 1,
        "classificacao": "Arrecadador",
        "descricao": "Instalado logo após a descida do viaduto em reta de fluxo livre de alta velocidade. Captura motoristas em velocidade de cruzeiro."
    },
    {
        "id": "RAD-CE-002",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "localizacao": "Cruzamento com Av. Oliveira Paiva",
        "lat": -3.7845,
        "lng": -38.4835,
        "velocidade_limite": 50,
        "multas_anuais": 22082,
        "faturamento_estimado": 4305990,
        "acidentes_3anos": 14,
        "obitos_3anos": 1,
        "classificacao": "Salva-Vidas",
        "descricao": "Cruzamento congestionado com tráfego intenso de pedestres e conversões perigosas. Reduziu colisões laterais graves no local."
    },
    {
        "id": "RAD-CE-003",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "localizacao": "Próximo ao Campus do Pici (UFC)",
        "lat": -3.7385,
        "lng": -38.5725,
        "velocidade_limite": 50,
        "multas_anuais": 33345,
        "faturamento_estimado": 6502275,
        "acidentes_3anos": 17,
        "obitos_3anos": 1,
        "classificacao": "Salva-Vidas",
        "descricao": "Zona de tráfego universitário intenso e travessia frequente de estudantes. Ponto crítico para redução de velocidade."
    },
    {
        "id": "RAD-CE-004",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "localizacao": "Cruzamento com Terminal Antônio Bezerra",
        "lat": -3.736,
        "lng": -38.584,
        "velocidade_limite": 50,
        "multas_anuais": 45607,
        "faturamento_estimado": 8893365,
        "acidentes_3anos": 28,
        "obitos_3anos": 3,
        "classificacao": "Salva-Vidas",
        "descricao": "Ponto crítico de segurança devido ao tráfego pesado de ônibus e movimentação massiva de pedestres que acessam o terminal."
    },
    {
        "id": "RAD-CE-005",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "localizacao": "Próximo ao Marina Park",
        "lat": -3.719,
        "lng": -38.5365,
        "velocidade_limite": 50,
        "multas_anuais": 16855,
        "faturamento_estimado": 3286725,
        "acidentes_3anos": 1,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Instalado em reta plana à beira-mar com poucas travessias. Faturamento elevado devido à tendência natural de aceleração dos veículos."
    },
    {
        "id": "RAD-CE-006",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "localizacao": "Cruzamento com Av. Pasteur",
        "lat": -3.7095,
        "lng": -38.561,
        "velocidade_limite": 50,
        "multas_anuais": 25308,
        "faturamento_estimado": 4935060,
        "acidentes_3anos": 21,
        "obitos_3anos": 4,
        "classificacao": "Salva-Vidas",
        "descricao": "Protege a travessia de ciclistas e moradores em cruzamento crítico de acesso aos bairros populares do entorno."
    },
    {
        "id": "RAD-CE-007",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "localizacao": "Cruzamento com Av. Domingos Olímpio",
        "lat": -3.742,
        "lng": -38.5305,
        "velocidade_limite": 50,
        "multas_anuais": 30352,
        "faturamento_estimado": 5918640,
        "acidentes_3anos": 11,
        "obitos_3anos": 0,
        "classificacao": "Misto",
        "descricao": "Controla velocidade e invasão de faixas em cruzamento arterial no centro da cidade, registrando sinistralidade moderada."
    },
    {
        "id": "RAD-CE-008",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "localizacao": "Próximo à descida do Viaduto da BR-116",
        "lat": -3.7555,
        "lng": -38.532,
        "velocidade_limite": 60,
        "multas_anuais": 25766,
        "faturamento_estimado": 5024370,
        "acidentes_3anos": 2,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Ponto de transição rápida de fluxo da rodovia federal BR-116 para a avenida municipal, resultando em altos registros de infrações."
    },
    {
        "id": "RAD-CE-009",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "localizacao": "Próximo ao North Shopping",
        "lat": -3.7355,
        "lng": -38.563,
        "velocidade_limite": 50,
        "multas_anuais": 35995,
        "faturamento_estimado": 7019025,
        "acidentes_3anos": 12,
        "obitos_3anos": 3,
        "classificacao": "Misto",
        "descricao": "Avenida com corredor BRT. O radar fiscaliza limite de velocidade geral e invasões de faixas exclusivas em área comercial densa."
    },
    {
        "id": "RAD-CE-010",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "localizacao": "Cruzamento com Rua Padre Anchieta",
        "lat": -3.7335,
        "lng": -38.551,
        "velocidade_limite": 50,
        "multas_anuais": 13679,
        "faturamento_estimado": 2667405,
        "acidentes_3anos": 23,
        "obitos_3anos": 3,
        "classificacao": "Salva-Vidas",
        "descricao": "Localizado em trecho com escolas e templos religiosos. Baixo volume de autuações, mas alta eficácia na contenção de atropelamentos."
    },
    {
        "id": "RAD-CE-011",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "localizacao": "Próximo ao Terminal do Siqueira",
        "lat": -3.7995,
        "lng": -38.591,
        "velocidade_limite": 50,
        "multas_anuais": 44172,
        "faturamento_estimado": 8613540,
        "acidentes_3anos": 26,
        "obitos_3anos": 5,
        "classificacao": "Salva-Vidas",
        "descricao": "Área de extrema criticidade. Alto fluxo de ônibus, pedestres nas calçadas e mototaxistas. Proteção direta à integridade física."
    },
    {
        "id": "RAD-CE-012",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "localizacao": "Entroncamento com Av. Perimetral",
        "lat": -3.815,
        "lng": -38.602,
        "velocidade_limite": 50,
        "multas_anuais": 30085,
        "faturamento_estimado": 5866575,
        "acidentes_3anos": 23,
        "obitos_3anos": 5,
        "classificacao": "Salva-Vidas",
        "descricao": "Interseção complexa com alto fluxo de caminhões e motos na periferia. Indispensável para prevenir colisões por conversões proibidas."
    },
    {
        "id": "RAD-CE-013",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "localizacao": "Curva da Messejana - km 4",
        "lat": -3.819,
        "lng": -38.502,
        "velocidade_limite": 60,
        "multas_anuais": 55000,
        "faturamento_estimado": 10725000,
        "acidentes_3anos": 14,
        "obitos_3anos": 6,
        "classificacao": "Salva-Vidas",
        "descricao": "Curva fechada em rodovia de tráfego intenso. Histórico de capotamentos graves de caminhões. Alta multa e alta redução de sinistros."
    },
    {
        "id": "RAD-CE-014",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "localizacao": "Trecho Aeroporto - km 2",
        "lat": -3.789,
        "lng": -38.519,
        "velocidade_limite": 80,
        "multas_anuais": 40313,
        "faturamento_estimado": 7861035,
        "acidentes_3anos": 1,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Reta plana de fluxo rápido em rodovia federal. O radar atua no limite de 80km/h com baixíssima taxa de acidentes no entorno imediato."
    },
    {
        "id": "RAD-CE-025",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "localizacao": "Cruzamento com Av. Virgílio Távora",
        "lat": -3.738,
        "lng": -38.498,
        "velocidade_limite": 50,
        "multas_anuais": 34293,
        "faturamento_estimado": 6687135,
        "acidentes_3anos": 10,
        "obitos_3anos": 3,
        "classificacao": "Misto",
        "descricao": "Localizado no coração financeiro da cidade. Controla velocidade e travessia de pedestres em cruzamento de alto padrão."
    },
    {
        "id": "RAD-CE-026",
        "cidade": "Fortaleza",
        "avenida": "Av. Senador Carlos Jereissati",
        "localizacao": "Acesso ao Aeroporto Pinto Martins",
        "lat": -3.7725,
        "lng": -38.542,
        "velocidade_limite": 60,
        "multas_anuais": 13802,
        "faturamento_estimado": 2691390,
        "acidentes_3anos": 0,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Instalado em via rápida de acesso ao terminal aeroportuário. Captura turistas e moradores distraídos a caminho do embarque."
    },
    {
        "id": "RAD-CE-027",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "localizacao": "Cruzamento com Av. Dom Manuel",
        "lat": -3.737,
        "lng": -38.521,
        "velocidade_limite": 50,
        "multas_anuais": 13591,
        "faturamento_estimado": 2650245,
        "acidentes_3anos": 16,
        "obitos_3anos": 3,
        "classificacao": "Salva-Vidas",
        "descricao": "Ponto de passagem crítico com alto tráfego comercial e travessia urbana. Historicamente propenso a colisões entre automóveis e ônibus."
    },
    {
        "id": "RAD-CE-015",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero",
        "localizacao": "Próximo ao Cariri Shopping",
        "lat": -7.2355,
        "lng": -39.3245,
        "velocidade_limite": 60,
        "multas_anuais": 12224,
        "faturamento_estimado": 2383680,
        "acidentes_3anos": 6,
        "obitos_3anos": 1,
        "classificacao": "Misto",
        "descricao": "Monitora principal artéria comercial do Cariri, garantindo velocidade segura em zona de alto tráfego de consumidores."
    },
    {
        "id": "RAD-CE-016",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Leão Sampaio",
        "localizacao": "Divisa com Barbalha",
        "lat": -7.265,
        "lng": -39.311,
        "velocidade_limite": 60,
        "multas_anuais": 18816,
        "faturamento_estimado": 3669120,
        "acidentes_3anos": 2,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Reta longa de descida na rodovia de ligação intermunicipal. Alto volume de multas devido à declividade natural da via."
    },
    {
        "id": "RAD-CE-028",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "localizacao": "Próximo ao Novo Juazeiro",
        "lat": -7.2215,
        "lng": -39.3035,
        "velocidade_limite": 50,
        "multas_anuais": 20475,
        "faturamento_estimado": 3992625,
        "acidentes_3anos": 12,
        "obitos_3anos": 1,
        "classificacao": "Misto",
        "descricao": "Avenida urbana residencial e universitária. Controla a velocidade de veículos de passeio e protege acessos locais."
    },
    {
        "id": "RAD-CE-029",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Virgílio Távora",
        "localizacao": "Trecho de acesso ao Aeroporto Regional",
        "lat": -7.218,
        "lng": -39.281,
        "velocidade_limite": 60,
        "multas_anuais": 8899,
        "faturamento_estimado": 1735305,
        "acidentes_3anos": 2,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Instalado em trecho retilíneo de acesso rápido. Pouca sinistralidade no entorno, mas alta incidência de multas."
    },
    {
        "id": "RAD-CE-030",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "localizacao": "Cruzamento central",
        "lat": -7.2255,
        "lng": -39.314,
        "velocidade_limite": 40,
        "multas_anuais": 9924,
        "faturamento_estimado": 1935180,
        "acidentes_3anos": 26,
        "obitos_3anos": 3,
        "classificacao": "Salva-Vidas",
        "descricao": "Instalado em área comercial densa com alto fluxo de pedestres e romeiros. Essencial para a redução de atropelamentos no centro."
    },
    {
        "id": "RAD-CE-017",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "localizacao": "Centro de Sobral",
        "lat": -3.6872,
        "lng": -40.3521,
        "velocidade_limite": 50,
        "multas_anuais": 17215,
        "faturamento_estimado": 3356925,
        "acidentes_3anos": 21,
        "obitos_3anos": 3,
        "classificacao": "Salva-Vidas",
        "descricao": "Instalado no centro de Sobral. Velocidade restrita devido à intensa circulação de pedestres, ciclistas e tráfego local."
    },
    {
        "id": "RAD-CE-018",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "localizacao": "Próximo à Fábrica Grendene",
        "lat": -3.6765,
        "lng": -40.3685,
        "velocidade_limite": 50,
        "multas_anuais": 14115,
        "faturamento_estimado": 2752425,
        "acidentes_3anos": 8,
        "obitos_3anos": 0,
        "classificacao": "Misto",
        "descricao": "Ponto de alto tráfego nos turnos operários da fábrica. Controla velocidade e travessia massiva de trabalhadores."
    },
    {
        "id": "RAD-CE-031",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "localizacao": "Próximo ao bairro Junco",
        "lat": -3.6925,
        "lng": -40.3705,
        "velocidade_limite": 50,
        "multas_anuais": 20644,
        "faturamento_estimado": 4025580,
        "acidentes_3anos": 28,
        "obitos_3anos": 7,
        "classificacao": "Salva-Vidas",
        "descricao": "Protege pedestres e ciclistas em via que conecta bairros populosos de Sobral, com histórico expressivo de colisões."
    },
    {
        "id": "RAD-CE-032",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "localizacao": "Próximo ao Sobral Shopping",
        "lat": -3.682,
        "lng": -40.3415,
        "velocidade_limite": 50,
        "multas_anuais": 22180,
        "faturamento_estimado": 4325100,
        "acidentes_3anos": 11,
        "obitos_3anos": 1,
        "classificacao": "Misto",
        "descricao": "Controla velocidade em via de ligação de comércio nobre e polos de saúde da cidade."
    },
    {
        "id": "RAD-CE-033",
        "cidade": "Sobral",
        "avenida": "Av. Dr. Guarany",
        "localizacao": "Próximo ao Arco de Sobral",
        "lat": -3.6845,
        "lng": -40.3585,
        "velocidade_limite": 50,
        "multas_anuais": 16701,
        "faturamento_estimado": 3256695,
        "acidentes_3anos": 2,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Trecho de pista dupla com ampla visibilidade. Alta taxa de multas por limite excedido em descida reta suave."
    },
    {
        "id": "RAD-CE-019",
        "cidade": "Caucaia",
        "avenida": "Rodovia CE-085",
        "localizacao": "Trecho Km 5 - Caucaia",
        "lat": -3.708,
        "lng": -38.675,
        "velocidade_limite": 60,
        "multas_anuais": 29479,
        "faturamento_estimado": 5748405,
        "acidentes_3anos": 1,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Localizado logo após a saída de aclive/túnel em via rápida que liga à zona turística do Cumbuco. Alto índice de infrações de velocidade."
    },
    {
        "id": "RAD-CE-020",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "localizacao": "Centro de Caucaia",
        "lat": -3.7315,
        "lng": -38.652,
        "velocidade_limite": 50,
        "multas_anuais": 22023,
        "faturamento_estimado": 4294485,
        "acidentes_3anos": 18,
        "obitos_3anos": 4,
        "classificacao": "Salva-Vidas",
        "descricao": "Via de acesso central. Protege travessia de pedestres e comércio, com histórico expressivo de acidentes antes da instalação."
    },
    {
        "id": "RAD-CE-034",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222",
        "localizacao": "Km 10 - Tabapuá",
        "lat": -3.735,
        "lng": -38.632,
        "velocidade_limite": 60,
        "multas_anuais": 16251,
        "faturamento_estimado": 3168945,
        "acidentes_3anos": 7,
        "obitos_3anos": 1,
        "classificacao": "Misto",
        "descricao": "Trecho rodoviário densamente povoado em Caucaia. Controla a velocidade no conflito de trânsito rodoviário e local."
    },
    {
        "id": "RAD-CE-035",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "localizacao": "Próximo à Praça da Câmara",
        "lat": -3.7255,
        "lng": -38.657,
        "velocidade_limite": 50,
        "multas_anuais": 13787,
        "faturamento_estimado": 2688465,
        "acidentes_3anos": 17,
        "obitos_3anos": 1,
        "classificacao": "Salva-Vidas",
        "descricao": "Posicionado em área governamental e escolar. Foco exclusivo na moderação de velocidade para a travessia de pedestres."
    },
    {
        "id": "RAD-CE-036",
        "cidade": "Caucaia",
        "avenida": "Av. Central",
        "localizacao": "Entrada de Icaraí",
        "lat": -3.6965,
        "lng": -38.683,
        "velocidade_limite": 60,
        "multas_anuais": 18797,
        "faturamento_estimado": 3665415,
        "acidentes_3anos": 1,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Posicionado em reta de descida de acesso à praia. Aplica alto índice de penalidades nos períodos de fim de semana."
    },
    {
        "id": "RAD-CE-021",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch",
        "localizacao": "Próximo ao acesso da Ceasa",
        "lat": -3.858,
        "lng": -38.6185,
        "velocidade_limite": 60,
        "multas_anuais": 34741,
        "faturamento_estimado": 6774495,
        "acidentes_3anos": 1,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Posicionado em reta rápida de forte tráfego de caminhões de carga e ônibus. Faturamento elevado em trecho plano."
    },
    {
        "id": "RAD-CE-022",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "localizacao": "Centro de Maracanaú",
        "lat": -3.8785,
        "lng": -38.6235,
        "velocidade_limite": 50,
        "multas_anuais": 6352,
        "faturamento_estimado": 1238640,
        "acidentes_3anos": 9,
        "obitos_3anos": 0,
        "classificacao": "Misto",
        "descricao": "Controla velocidade em via coletora no centro, com histórico moderado de colisões laterais em cruzamentos menores."
    },
    {
        "id": "RAD-CE-037",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "localizacao": "Próximo ao Jereissati I",
        "lat": -3.871,
        "lng": -38.612,
        "velocidade_limite": 50,
        "multas_anuais": 15066,
        "faturamento_estimado": 2937870,
        "acidentes_3anos": 19,
        "obitos_3anos": 6,
        "classificacao": "Salva-Vidas",
        "descricao": "Instalado em avenida de alta circulação de bicicletas e pedestres no principal conjunto habitacional da cidade."
    },
    {
        "id": "RAD-CE-038",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "localizacao": "Distrito Industrial I",
        "lat": -3.863,
        "lng": -38.5865,
        "velocidade_limite": 60,
        "multas_anuais": 27858,
        "faturamento_estimado": 5432310,
        "acidentes_3anos": 11,
        "obitos_3anos": 1,
        "classificacao": "Misto",
        "descricao": "Localizado em via com tráfego de carretas e maquinários pesados. Previne acidentes de proporções severas."
    },
    {
        "id": "RAD-CE-039",
        "cidade": "Maracanaú",
        "avenida": "Av. Dr. Almir Pinto",
        "localizacao": "Acesso a Maranguape",
        "lat": -3.891,
        "lng": -38.651,
        "velocidade_limite": 60,
        "multas_anuais": 13106,
        "faturamento_estimado": 2555670,
        "acidentes_3anos": 2,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Instalado em trecho plano de aceração que divide os municípios. Registra alto volume de excesso de velocidade."
    },
    {
        "id": "RAD-CE-023",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-040",
        "localizacao": "Trecho Km 22 - Aquiraz",
        "lat": -3.9555,
        "lng": -38.384,
        "velocidade_limite": 80,
        "multas_anuais": 16964,
        "faturamento_estimado": 3307980,
        "acidentes_3anos": 2,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Instalado em reta longa de descida rodoviária em direção ao litoral leste. Pouco histórico de colisões, alta captação de excesso."
    },
    {
        "id": "RAD-CE-024",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "localizacao": "Trecho Km 40 - Horizonte",
        "lat": -4.092,
        "lng": -38.508,
        "velocidade_limite": 80,
        "multas_anuais": 55000,
        "faturamento_estimado": 10725000,
        "acidentes_3anos": 21,
        "obitos_3anos": 2,
        "classificacao": "Salva-Vidas",
        "descricao": "Rodovia federal cortando perímetro urbano movimentado. Histórico crítico de atropelamentos severos de moradores locais."
    },
    {
        "id": "RAD-CE-040",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-040",
        "localizacao": "Trecho Km 15 - Eusébio",
        "lat": -3.876,
        "lng": -38.441,
        "velocidade_limite": 80,
        "multas_anuais": 27529,
        "faturamento_estimado": 5368155,
        "acidentes_3anos": 2,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Reta plana de rodovia com múltiplas faixas. Monitoramento estrito com baixo índice de sinistros graves reportados."
    },
    {
        "id": "RAD-CE-041",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-085",
        "localizacao": "Trecho Km 35 - São Gonçalo",
        "lat": -3.619,
        "lng": -38.891,
        "velocidade_limite": 80,
        "multas_anuais": 24146,
        "faturamento_estimado": 4708470,
        "acidentes_3anos": 1,
        "obitos_3anos": 0,
        "classificacao": "Arrecadador",
        "descricao": "Trecho retilíneo de tráfego portuário e turístico (acesso a Jericoacoara/Pecém). Alto volume de autuações."
    },
    {
        "id": "RAD-CE-042",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "localizacao": "Trecho Km 25 - Croatá",
        "lat": -3.731,
        "lng": -38.784,
        "velocidade_limite": 80,
        "multas_anuais": 31095,
        "faturamento_estimado": 6063525,
        "acidentes_3anos": 11,
        "obitos_3anos": 1,
        "classificacao": "Misto",
        "descricao": "Área de passagem urbana de pequeno distrito. Controla a velocidade em interseção de pedestres."
    },
    {
        "id": "RAD-CE-043",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "localizacao": "Trecho Km 18 - Pacatuba",
        "lat": -3.992,
        "lng": -38.618,
        "velocidade_limite": 60,
        "multas_anuais": 20501,
        "faturamento_estimado": 3997695,
        "acidentes_3anos": 27,
        "obitos_3anos": 4,
        "classificacao": "Salva-Vidas",
        "descricao": "Controla velocidade em descida sinuosa de rodovia estadual com alto tráfego. Reduziu capotamentos no local."
    }
];

let ACIDENTES = [
    {
        "id": "AC-001",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.79103,
        "lng": -38.47911,
        "data": "2024-04-14"
    },
    {
        "id": "AC-002",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.79182,
        "lng": -38.48015,
        "data": "2024-02-02"
    },
    {
        "id": "AC-003",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.78431,
        "lng": -38.48338,
        "data": "2024-07-22"
    },
    {
        "id": "AC-004",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.78462,
        "lng": -38.48407,
        "data": "2025-08-26"
    },
    {
        "id": "AC-005",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.78463,
        "lng": -38.4828,
        "data": "2025-12-15"
    },
    {
        "id": "AC-006",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.78473,
        "lng": -38.48338,
        "data": "2024-04-14"
    },
    {
        "id": "AC-007",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.7844,
        "lng": -38.48343,
        "data": "2024-09-27"
    },
    {
        "id": "AC-008",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.78429,
        "lng": -38.48406,
        "data": "2024-03-21"
    },
    {
        "id": "AC-009",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.78514,
        "lng": -38.48372,
        "data": "2025-08-14"
    },
    {
        "id": "AC-010",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.78447,
        "lng": -38.48341,
        "data": "2024-03-22"
    },
    {
        "id": "AC-011",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.78407,
        "lng": -38.48406,
        "data": "2025-10-12"
    },
    {
        "id": "AC-012",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.78441,
        "lng": -38.48365,
        "data": "2025-12-19"
    },
    {
        "id": "AC-013",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.784,
        "lng": -38.48371,
        "data": "2025-06-30"
    },
    {
        "id": "AC-014",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.78452,
        "lng": -38.48367,
        "data": "2024-08-12"
    },
    {
        "id": "AC-015",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.78478,
        "lng": -38.48413,
        "data": "2024-02-02"
    },
    {
        "id": "AC-016",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.78438,
        "lng": -38.48383,
        "data": "2024-11-18"
    },
    {
        "id": "AC-017",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.73869,
        "lng": -38.57279,
        "data": "2024-05-26"
    },
    {
        "id": "AC-018",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73852,
        "lng": -38.57227,
        "data": "2025-08-21"
    },
    {
        "id": "AC-019",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73894,
        "lng": -38.57229,
        "data": "2025-06-05"
    },
    {
        "id": "AC-020",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.73912,
        "lng": -38.57247,
        "data": "2025-10-04"
    },
    {
        "id": "AC-021",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.7382,
        "lng": -38.57202,
        "data": "2025-01-25"
    },
    {
        "id": "AC-022",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73883,
        "lng": -38.57273,
        "data": "2024-01-12"
    },
    {
        "id": "AC-023",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.73856,
        "lng": -38.57262,
        "data": "2025-10-18"
    },
    {
        "id": "AC-024",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73864,
        "lng": -38.57227,
        "data": "2024-09-26"
    },
    {
        "id": "AC-025",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73788,
        "lng": -38.57261,
        "data": "2025-10-02"
    },
    {
        "id": "AC-026",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73866,
        "lng": -38.57199,
        "data": "2025-01-17"
    },
    {
        "id": "AC-027",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73846,
        "lng": -38.57296,
        "data": "2024-01-01"
    },
    {
        "id": "AC-028",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73884,
        "lng": -38.57274,
        "data": "2024-11-10"
    },
    {
        "id": "AC-029",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73848,
        "lng": -38.57227,
        "data": "2024-03-28"
    },
    {
        "id": "AC-030",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73858,
        "lng": -38.57316,
        "data": "2024-05-08"
    },
    {
        "id": "AC-031",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73822,
        "lng": -38.5722,
        "data": "2025-06-24"
    },
    {
        "id": "AC-032",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73824,
        "lng": -38.57276,
        "data": "2025-12-07"
    },
    {
        "id": "AC-033",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.73841,
        "lng": -38.57223,
        "data": "2025-03-24"
    },
    {
        "id": "AC-034",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73614,
        "lng": -38.58402,
        "data": "2024-01-22"
    },
    {
        "id": "AC-035",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73619,
        "lng": -38.58412,
        "data": "2025-10-08"
    },
    {
        "id": "AC-036",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73591,
        "lng": -38.58397,
        "data": "2024-03-13"
    },
    {
        "id": "AC-037",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73626,
        "lng": -38.58402,
        "data": "2024-05-15"
    },
    {
        "id": "AC-038",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73612,
        "lng": -38.58471,
        "data": "2025-04-29"
    },
    {
        "id": "AC-039",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.73593,
        "lng": -38.58418,
        "data": "2024-12-28"
    },
    {
        "id": "AC-040",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73636,
        "lng": -38.58381,
        "data": "2024-03-03"
    },
    {
        "id": "AC-041",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.73625,
        "lng": -38.58383,
        "data": "2024-07-15"
    },
    {
        "id": "AC-042",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73586,
        "lng": -38.58364,
        "data": "2025-04-18"
    },
    {
        "id": "AC-043",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.736,
        "lng": -38.58325,
        "data": "2024-04-10"
    },
    {
        "id": "AC-044",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73523,
        "lng": -38.58375,
        "data": "2024-08-30"
    },
    {
        "id": "AC-045",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73579,
        "lng": -38.58364,
        "data": "2024-03-01"
    },
    {
        "id": "AC-046",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73598,
        "lng": -38.58396,
        "data": "2024-10-19"
    },
    {
        "id": "AC-047",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73669,
        "lng": -38.58364,
        "data": "2025-11-08"
    },
    {
        "id": "AC-048",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73603,
        "lng": -38.58416,
        "data": "2025-08-16"
    },
    {
        "id": "AC-049",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73601,
        "lng": -38.58409,
        "data": "2025-08-21"
    },
    {
        "id": "AC-050",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73674,
        "lng": -38.58389,
        "data": "2025-06-04"
    },
    {
        "id": "AC-051",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73584,
        "lng": -38.58391,
        "data": "2025-02-17"
    },
    {
        "id": "AC-052",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73547,
        "lng": -38.5835,
        "data": "2024-02-10"
    },
    {
        "id": "AC-053",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73627,
        "lng": -38.58425,
        "data": "2024-11-19"
    },
    {
        "id": "AC-054",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.73582,
        "lng": -38.58408,
        "data": "2024-09-28"
    },
    {
        "id": "AC-055",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73644,
        "lng": -38.58366,
        "data": "2024-03-15"
    },
    {
        "id": "AC-056",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73548,
        "lng": -38.58397,
        "data": "2024-03-16"
    },
    {
        "id": "AC-057",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73642,
        "lng": -38.5841,
        "data": "2024-03-11"
    },
    {
        "id": "AC-058",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73576,
        "lng": -38.58423,
        "data": "2025-12-21"
    },
    {
        "id": "AC-059",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73626,
        "lng": -38.58325,
        "data": "2024-01-09"
    },
    {
        "id": "AC-060",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73623,
        "lng": -38.58441,
        "data": "2024-05-17"
    },
    {
        "id": "AC-061",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.73607,
        "lng": -38.58328,
        "data": "2024-10-05"
    },
    {
        "id": "AC-062",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.71947,
        "lng": -38.53686,
        "data": "2025-06-01"
    },
    {
        "id": "AC-063",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.70951,
        "lng": -38.56026,
        "data": "2024-10-10"
    },
    {
        "id": "AC-064",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.70921,
        "lng": -38.56092,
        "data": "2024-06-14"
    },
    {
        "id": "AC-065",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.70953,
        "lng": -38.56147,
        "data": "2024-04-24"
    },
    {
        "id": "AC-066",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.70886,
        "lng": -38.56067,
        "data": "2024-02-06"
    },
    {
        "id": "AC-067",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.70925,
        "lng": -38.56142,
        "data": "2024-02-12"
    },
    {
        "id": "AC-068",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.70976,
        "lng": -38.56032,
        "data": "2025-01-01"
    },
    {
        "id": "AC-069",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.70944,
        "lng": -38.56077,
        "data": "2025-02-20"
    },
    {
        "id": "AC-070",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.70889,
        "lng": -38.5611,
        "data": "2024-06-15"
    },
    {
        "id": "AC-071",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.70884,
        "lng": -38.5611,
        "data": "2024-07-02"
    },
    {
        "id": "AC-072",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.70953,
        "lng": -38.5613,
        "data": "2024-09-30"
    },
    {
        "id": "AC-073",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.70919,
        "lng": -38.56051,
        "data": "2025-04-26"
    },
    {
        "id": "AC-074",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.70938,
        "lng": -38.56034,
        "data": "2024-08-21"
    },
    {
        "id": "AC-075",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.70941,
        "lng": -38.56046,
        "data": "2024-03-12"
    },
    {
        "id": "AC-076",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.70925,
        "lng": -38.56105,
        "data": "2025-11-26"
    },
    {
        "id": "AC-077",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.70905,
        "lng": -38.56105,
        "data": "2024-09-24"
    },
    {
        "id": "AC-078",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.70916,
        "lng": -38.5603,
        "data": "2025-09-02"
    },
    {
        "id": "AC-079",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.71005,
        "lng": -38.56076,
        "data": "2025-06-07"
    },
    {
        "id": "AC-080",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.70895,
        "lng": -38.56051,
        "data": "2025-03-22"
    },
    {
        "id": "AC-081",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.70875,
        "lng": -38.56099,
        "data": "2025-01-07"
    },
    {
        "id": "AC-082",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.7102,
        "lng": -38.56068,
        "data": "2024-11-17"
    },
    {
        "id": "AC-083",
        "cidade": "Fortaleza",
        "avenida": "Av. Leste-Oeste",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.70957,
        "lng": -38.56112,
        "data": "2024-11-12"
    },
    {
        "id": "AC-084",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.7423,
        "lng": -38.53031,
        "data": "2024-07-15"
    },
    {
        "id": "AC-085",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.74267,
        "lng": -38.53013,
        "data": "2025-09-22"
    },
    {
        "id": "AC-086",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.74232,
        "lng": -38.53065,
        "data": "2024-10-20"
    },
    {
        "id": "AC-087",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.74184,
        "lng": -38.52987,
        "data": "2025-04-21"
    },
    {
        "id": "AC-088",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.74252,
        "lng": -38.5303,
        "data": "2025-11-05"
    },
    {
        "id": "AC-089",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.74162,
        "lng": -38.53028,
        "data": "2024-04-05"
    },
    {
        "id": "AC-090",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.74174,
        "lng": -38.53106,
        "data": "2024-07-22"
    },
    {
        "id": "AC-091",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.74195,
        "lng": -38.53044,
        "data": "2024-03-15"
    },
    {
        "id": "AC-092",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.74269,
        "lng": -38.5303,
        "data": "2025-05-21"
    },
    {
        "id": "AC-093",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.74213,
        "lng": -38.53041,
        "data": "2025-03-11"
    },
    {
        "id": "AC-094",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.74187,
        "lng": -38.52985,
        "data": "2024-02-21"
    },
    {
        "id": "AC-095",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.7555,
        "lng": -38.53131,
        "data": "2025-11-14"
    },
    {
        "id": "AC-096",
        "cidade": "Fortaleza",
        "avenida": "Av. Aguanambi",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.75596,
        "lng": -38.53209,
        "data": "2025-09-19"
    },
    {
        "id": "AC-097",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73558,
        "lng": -38.56342,
        "data": "2025-04-01"
    },
    {
        "id": "AC-098",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73501,
        "lng": -38.56337,
        "data": "2024-09-10"
    },
    {
        "id": "AC-099",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.73536,
        "lng": -38.56322,
        "data": "2025-10-03"
    },
    {
        "id": "AC-100",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.73547,
        "lng": -38.56262,
        "data": "2024-10-05"
    },
    {
        "id": "AC-101",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.73587,
        "lng": -38.56238,
        "data": "2024-08-24"
    },
    {
        "id": "AC-102",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73562,
        "lng": -38.56289,
        "data": "2025-02-21"
    },
    {
        "id": "AC-103",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.7357,
        "lng": -38.56265,
        "data": "2025-02-02"
    },
    {
        "id": "AC-104",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73509,
        "lng": -38.56328,
        "data": "2025-01-24"
    },
    {
        "id": "AC-105",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73626,
        "lng": -38.56289,
        "data": "2025-03-05"
    },
    {
        "id": "AC-106",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.73609,
        "lng": -38.56314,
        "data": "2025-05-14"
    },
    {
        "id": "AC-107",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73543,
        "lng": -38.56263,
        "data": "2025-11-15"
    },
    {
        "id": "AC-108",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73565,
        "lng": -38.56332,
        "data": "2024-05-10"
    },
    {
        "id": "AC-109",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73422,
        "lng": -38.55116,
        "data": "2024-03-26"
    },
    {
        "id": "AC-110",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73359,
        "lng": -38.55112,
        "data": "2024-09-23"
    },
    {
        "id": "AC-111",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73365,
        "lng": -38.55086,
        "data": "2024-10-11"
    },
    {
        "id": "AC-112",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73349,
        "lng": -38.55168,
        "data": "2025-04-26"
    },
    {
        "id": "AC-113",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.73305,
        "lng": -38.55094,
        "data": "2024-08-17"
    },
    {
        "id": "AC-114",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73388,
        "lng": -38.55152,
        "data": "2024-09-10"
    },
    {
        "id": "AC-115",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73348,
        "lng": -38.55094,
        "data": "2025-04-29"
    },
    {
        "id": "AC-116",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73373,
        "lng": -38.55142,
        "data": "2025-01-12"
    },
    {
        "id": "AC-117",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73325,
        "lng": -38.55056,
        "data": "2024-06-16"
    },
    {
        "id": "AC-118",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73338,
        "lng": -38.55103,
        "data": "2025-08-12"
    },
    {
        "id": "AC-119",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73384,
        "lng": -38.5517,
        "data": "2024-03-18"
    },
    {
        "id": "AC-120",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73407,
        "lng": -38.55137,
        "data": "2025-12-01"
    },
    {
        "id": "AC-121",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73361,
        "lng": -38.55108,
        "data": "2024-12-21"
    },
    {
        "id": "AC-122",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73404,
        "lng": -38.55111,
        "data": "2024-01-13"
    },
    {
        "id": "AC-123",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73311,
        "lng": -38.55155,
        "data": "2025-10-12"
    },
    {
        "id": "AC-124",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73319,
        "lng": -38.55125,
        "data": "2025-06-18"
    },
    {
        "id": "AC-125",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73325,
        "lng": -38.55105,
        "data": "2025-05-10"
    },
    {
        "id": "AC-126",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73416,
        "lng": -38.55085,
        "data": "2024-09-08"
    },
    {
        "id": "AC-127",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.73345,
        "lng": -38.5511,
        "data": "2025-04-20"
    },
    {
        "id": "AC-128",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.734,
        "lng": -38.55124,
        "data": "2024-11-28"
    },
    {
        "id": "AC-129",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.73341,
        "lng": -38.55081,
        "data": "2024-10-13"
    },
    {
        "id": "AC-130",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73308,
        "lng": -38.5514,
        "data": "2025-06-13"
    },
    {
        "id": "AC-131",
        "cidade": "Fortaleza",
        "avenida": "Av. Bezerra de Menezes",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.7334,
        "lng": -38.55104,
        "data": "2025-07-22"
    },
    {
        "id": "AC-132",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.79948,
        "lng": -38.59059,
        "data": "2024-01-18"
    },
    {
        "id": "AC-133",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.79932,
        "lng": -38.59088,
        "data": "2025-11-10"
    },
    {
        "id": "AC-134",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.79985,
        "lng": -38.5912,
        "data": "2025-07-17"
    },
    {
        "id": "AC-135",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.79978,
        "lng": -38.59049,
        "data": "2024-08-24"
    },
    {
        "id": "AC-136",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.79936,
        "lng": -38.59087,
        "data": "2025-12-07"
    },
    {
        "id": "AC-137",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.79942,
        "lng": -38.59081,
        "data": "2025-06-21"
    },
    {
        "id": "AC-138",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.80015,
        "lng": -38.59145,
        "data": "2024-08-20"
    },
    {
        "id": "AC-139",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.79968,
        "lng": -38.59079,
        "data": "2024-10-07"
    },
    {
        "id": "AC-140",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.79942,
        "lng": -38.59098,
        "data": "2025-10-15"
    },
    {
        "id": "AC-141",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.79922,
        "lng": -38.59131,
        "data": "2024-10-18"
    },
    {
        "id": "AC-142",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.79987,
        "lng": -38.59093,
        "data": "2024-09-15"
    },
    {
        "id": "AC-143",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.79912,
        "lng": -38.59115,
        "data": "2025-05-18"
    },
    {
        "id": "AC-144",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.79903,
        "lng": -38.59076,
        "data": "2025-07-30"
    },
    {
        "id": "AC-145",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.7994,
        "lng": -38.59103,
        "data": "2025-03-02"
    },
    {
        "id": "AC-146",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.80001,
        "lng": -38.5914,
        "data": "2025-01-24"
    },
    {
        "id": "AC-147",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.79987,
        "lng": -38.59088,
        "data": "2024-11-08"
    },
    {
        "id": "AC-148",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.79958,
        "lng": -38.59104,
        "data": "2024-07-31"
    },
    {
        "id": "AC-149",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.79967,
        "lng": -38.59118,
        "data": "2024-06-26"
    },
    {
        "id": "AC-150",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.79966,
        "lng": -38.59105,
        "data": "2025-04-26"
    },
    {
        "id": "AC-151",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.79956,
        "lng": -38.59079,
        "data": "2024-03-13"
    },
    {
        "id": "AC-152",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.79979,
        "lng": -38.59169,
        "data": "2025-11-08"
    },
    {
        "id": "AC-153",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.79943,
        "lng": -38.59119,
        "data": "2025-10-25"
    },
    {
        "id": "AC-154",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -3.79935,
        "lng": -38.5908,
        "data": "2024-06-18"
    },
    {
        "id": "AC-155",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.79937,
        "lng": -38.59148,
        "data": "2025-03-25"
    },
    {
        "id": "AC-156",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.79909,
        "lng": -38.5906,
        "data": "2025-05-27"
    },
    {
        "id": "AC-157",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.79987,
        "lng": -38.59109,
        "data": "2024-11-26"
    },
    {
        "id": "AC-158",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.815,
        "lng": -38.60189,
        "data": "2025-08-24"
    },
    {
        "id": "AC-159",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.81423,
        "lng": -38.60225,
        "data": "2025-08-13"
    },
    {
        "id": "AC-160",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.8144,
        "lng": -38.60184,
        "data": "2024-10-11"
    },
    {
        "id": "AC-161",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81479,
        "lng": -38.60155,
        "data": "2024-04-03"
    },
    {
        "id": "AC-162",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.81535,
        "lng": -38.60193,
        "data": "2024-06-13"
    },
    {
        "id": "AC-163",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81528,
        "lng": -38.6015,
        "data": "2025-07-17"
    },
    {
        "id": "AC-164",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.81489,
        "lng": -38.60197,
        "data": "2025-02-17"
    },
    {
        "id": "AC-165",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.81455,
        "lng": -38.60251,
        "data": "2025-04-18"
    },
    {
        "id": "AC-166",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81516,
        "lng": -38.6019,
        "data": "2025-10-02"
    },
    {
        "id": "AC-167",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.81508,
        "lng": -38.60197,
        "data": "2024-10-21"
    },
    {
        "id": "AC-168",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.81554,
        "lng": -38.60178,
        "data": "2024-09-02"
    },
    {
        "id": "AC-169",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.81507,
        "lng": -38.60227,
        "data": "2024-04-05"
    },
    {
        "id": "AC-170",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -3.81489,
        "lng": -38.60132,
        "data": "2025-10-25"
    },
    {
        "id": "AC-171",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.81479,
        "lng": -38.60237,
        "data": "2024-10-06"
    },
    {
        "id": "AC-172",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81536,
        "lng": -38.60179,
        "data": "2025-07-18"
    },
    {
        "id": "AC-173",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.81488,
        "lng": -38.60185,
        "data": "2024-03-12"
    },
    {
        "id": "AC-174",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.81511,
        "lng": -38.60136,
        "data": "2024-09-30"
    },
    {
        "id": "AC-175",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.81489,
        "lng": -38.60224,
        "data": "2025-08-16"
    },
    {
        "id": "AC-176",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.81458,
        "lng": -38.602,
        "data": "2025-05-10"
    },
    {
        "id": "AC-177",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81526,
        "lng": -38.60161,
        "data": "2024-11-25"
    },
    {
        "id": "AC-178",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81446,
        "lng": -38.60258,
        "data": "2024-08-27"
    },
    {
        "id": "AC-179",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81478,
        "lng": -38.60228,
        "data": "2025-01-25"
    },
    {
        "id": "AC-180",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.81542,
        "lng": -38.60164,
        "data": "2025-05-22"
    },
    {
        "id": "AC-181",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.81845,
        "lng": -38.50144,
        "data": "2025-03-26"
    },
    {
        "id": "AC-182",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.8184,
        "lng": -38.50157,
        "data": "2025-02-23"
    },
    {
        "id": "AC-183",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.81846,
        "lng": -38.50257,
        "data": "2024-12-12"
    },
    {
        "id": "AC-184",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.81925,
        "lng": -38.50224,
        "data": "2025-11-21"
    },
    {
        "id": "AC-185",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81879,
        "lng": -38.50226,
        "data": "2025-07-08"
    },
    {
        "id": "AC-186",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.81891,
        "lng": -38.50198,
        "data": "2024-08-20"
    },
    {
        "id": "AC-187",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -3.81901,
        "lng": -38.50238,
        "data": "2025-03-30"
    },
    {
        "id": "AC-188",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.81886,
        "lng": -38.50176,
        "data": "2024-02-27"
    },
    {
        "id": "AC-189",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.81909,
        "lng": -38.50168,
        "data": "2025-02-25"
    },
    {
        "id": "AC-190",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.8196,
        "lng": -38.50226,
        "data": "2025-09-16"
    },
    {
        "id": "AC-191",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.81864,
        "lng": -38.50238,
        "data": "2024-05-26"
    },
    {
        "id": "AC-192",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.81894,
        "lng": -38.50147,
        "data": "2025-04-21"
    },
    {
        "id": "AC-193",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.81854,
        "lng": -38.50233,
        "data": "2024-12-19"
    },
    {
        "id": "AC-194",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.81873,
        "lng": -38.50202,
        "data": "2025-04-12"
    },
    {
        "id": "AC-195",
        "cidade": "Fortaleza",
        "avenida": "BR-116",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.78889,
        "lng": -38.51868,
        "data": "2025-01-25"
    },
    {
        "id": "AC-196",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73817,
        "lng": -38.49779,
        "data": "2025-11-05"
    },
    {
        "id": "AC-197",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73804,
        "lng": -38.49797,
        "data": "2025-09-12"
    },
    {
        "id": "AC-198",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.73802,
        "lng": -38.49868,
        "data": "2025-09-13"
    },
    {
        "id": "AC-199",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73793,
        "lng": -38.4982,
        "data": "2025-11-25"
    },
    {
        "id": "AC-200",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73798,
        "lng": -38.49863,
        "data": "2025-10-05"
    },
    {
        "id": "AC-201",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.73757,
        "lng": -38.4977,
        "data": "2024-02-04"
    },
    {
        "id": "AC-202",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73853,
        "lng": -38.49829,
        "data": "2024-11-30"
    },
    {
        "id": "AC-203",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.738,
        "lng": -38.49818,
        "data": "2025-01-09"
    },
    {
        "id": "AC-204",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.73873,
        "lng": -38.49814,
        "data": "2025-05-08"
    },
    {
        "id": "AC-205",
        "cidade": "Fortaleza",
        "avenida": "Av. Santos Dumont",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73773,
        "lng": -38.49806,
        "data": "2025-04-24"
    },
    {
        "id": "AC-206",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73699,
        "lng": -38.52122,
        "data": "2025-07-24"
    },
    {
        "id": "AC-207",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.73743,
        "lng": -38.52051,
        "data": "2024-05-06"
    },
    {
        "id": "AC-208",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73754,
        "lng": -38.52084,
        "data": "2025-01-25"
    },
    {
        "id": "AC-209",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.73666,
        "lng": -38.52169,
        "data": "2025-04-27"
    },
    {
        "id": "AC-210",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73629,
        "lng": -38.52089,
        "data": "2024-08-14"
    },
    {
        "id": "AC-211",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73732,
        "lng": -38.52143,
        "data": "2025-10-26"
    },
    {
        "id": "AC-212",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.73713,
        "lng": -38.52092,
        "data": "2025-05-19"
    },
    {
        "id": "AC-213",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73683,
        "lng": -38.52085,
        "data": "2025-04-09"
    },
    {
        "id": "AC-214",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73753,
        "lng": -38.52044,
        "data": "2025-03-05"
    },
    {
        "id": "AC-215",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73751,
        "lng": -38.52131,
        "data": "2025-05-16"
    },
    {
        "id": "AC-216",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73757,
        "lng": -38.52151,
        "data": "2024-08-10"
    },
    {
        "id": "AC-217",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73772,
        "lng": -38.52073,
        "data": "2025-12-03"
    },
    {
        "id": "AC-218",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73749,
        "lng": -38.52046,
        "data": "2025-02-11"
    },
    {
        "id": "AC-219",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.73713,
        "lng": -38.52022,
        "data": "2024-04-03"
    },
    {
        "id": "AC-220",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73728,
        "lng": -38.52146,
        "data": "2024-02-21"
    },
    {
        "id": "AC-221",
        "cidade": "Fortaleza",
        "avenida": "Av. Heráclito Graça",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.73695,
        "lng": -38.52123,
        "data": "2024-07-29"
    },
    {
        "id": "AC-222",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -7.23527,
        "lng": -39.32491,
        "data": "2024-12-02"
    },
    {
        "id": "AC-223",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -7.2354,
        "lng": -39.32514,
        "data": "2024-05-28"
    },
    {
        "id": "AC-224",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -7.23504,
        "lng": -39.32454,
        "data": "2025-11-07"
    },
    {
        "id": "AC-225",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -7.2354,
        "lng": -39.32461,
        "data": "2025-08-25"
    },
    {
        "id": "AC-226",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -7.23558,
        "lng": -39.32434,
        "data": "2025-06-22"
    },
    {
        "id": "AC-227",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -7.23543,
        "lng": -39.32444,
        "data": "2025-06-09"
    },
    {
        "id": "AC-228",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Leão Sampaio",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -7.26467,
        "lng": -39.31073,
        "data": "2025-11-05"
    },
    {
        "id": "AC-229",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Leão Sampaio",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -7.26539,
        "lng": -39.31105,
        "data": "2025-05-05"
    },
    {
        "id": "AC-230",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22196,
        "lng": -39.30317,
        "data": "2024-03-16"
    },
    {
        "id": "AC-231",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -7.22127,
        "lng": -39.30367,
        "data": "2024-10-08"
    },
    {
        "id": "AC-232",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -7.22185,
        "lng": -39.30385,
        "data": "2025-09-03"
    },
    {
        "id": "AC-233",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -7.22188,
        "lng": -39.30357,
        "data": "2025-12-19"
    },
    {
        "id": "AC-234",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -7.22109,
        "lng": -39.30314,
        "data": "2024-08-08"
    },
    {
        "id": "AC-235",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22216,
        "lng": -39.30319,
        "data": "2025-02-12"
    },
    {
        "id": "AC-236",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -7.2216,
        "lng": -39.30344,
        "data": "2025-01-18"
    },
    {
        "id": "AC-237",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -7.22095,
        "lng": -39.30366,
        "data": "2024-03-28"
    },
    {
        "id": "AC-238",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -7.2214,
        "lng": -39.30343,
        "data": "2025-07-23"
    },
    {
        "id": "AC-239",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -7.22078,
        "lng": -39.30321,
        "data": "2025-02-24"
    },
    {
        "id": "AC-240",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -7.22184,
        "lng": -39.30306,
        "data": "2024-10-21"
    },
    {
        "id": "AC-241",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Castelo Branco",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -7.22175,
        "lng": -39.30369,
        "data": "2024-06-07"
    },
    {
        "id": "AC-242",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Virgílio Távora",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -7.21869,
        "lng": -39.28092,
        "data": "2025-01-11"
    },
    {
        "id": "AC-243",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Virgílio Távora",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.21781,
        "lng": -39.28083,
        "data": "2025-07-28"
    },
    {
        "id": "AC-244",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -7.22529,
        "lng": -39.31447,
        "data": "2025-09-15"
    },
    {
        "id": "AC-245",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -7.22489,
        "lng": -39.31429,
        "data": "2024-10-06"
    },
    {
        "id": "AC-246",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -7.22558,
        "lng": -39.31427,
        "data": "2024-07-04"
    },
    {
        "id": "AC-247",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -7.22517,
        "lng": -39.31435,
        "data": "2025-10-10"
    },
    {
        "id": "AC-248",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22539,
        "lng": -39.31402,
        "data": "2025-03-05"
    },
    {
        "id": "AC-249",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -7.22566,
        "lng": -39.31395,
        "data": "2025-08-04"
    },
    {
        "id": "AC-250",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -7.22609,
        "lng": -39.31441,
        "data": "2024-02-20"
    },
    {
        "id": "AC-251",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22562,
        "lng": -39.31422,
        "data": "2025-09-13"
    },
    {
        "id": "AC-252",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -7.22574,
        "lng": -39.31391,
        "data": "2024-12-19"
    },
    {
        "id": "AC-253",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22574,
        "lng": -39.31389,
        "data": "2025-06-23"
    },
    {
        "id": "AC-254",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -7.22554,
        "lng": -39.31407,
        "data": "2024-02-26"
    },
    {
        "id": "AC-255",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -7.22522,
        "lng": -39.31399,
        "data": "2024-09-18"
    },
    {
        "id": "AC-256",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22553,
        "lng": -39.31387,
        "data": "2024-06-28"
    },
    {
        "id": "AC-257",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -7.22519,
        "lng": -39.31367,
        "data": "2025-11-15"
    },
    {
        "id": "AC-258",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -7.22547,
        "lng": -39.31409,
        "data": "2025-03-22"
    },
    {
        "id": "AC-259",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -7.22476,
        "lng": -39.31391,
        "data": "2025-03-15"
    },
    {
        "id": "AC-260",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -7.22603,
        "lng": -39.31426,
        "data": "2025-02-18"
    },
    {
        "id": "AC-261",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -7.22521,
        "lng": -39.31396,
        "data": "2025-04-16"
    },
    {
        "id": "AC-262",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -7.22513,
        "lng": -39.31465,
        "data": "2024-09-06"
    },
    {
        "id": "AC-263",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -7.22582,
        "lng": -39.31386,
        "data": "2024-12-13"
    },
    {
        "id": "AC-264",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -7.22539,
        "lng": -39.31337,
        "data": "2025-06-27"
    },
    {
        "id": "AC-265",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -7.22624,
        "lng": -39.31405,
        "data": "2024-08-29"
    },
    {
        "id": "AC-266",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -7.22531,
        "lng": -39.31386,
        "data": "2025-11-02"
    },
    {
        "id": "AC-267",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22481,
        "lng": -39.31365,
        "data": "2025-07-31"
    },
    {
        "id": "AC-268",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -7.22548,
        "lng": -39.31439,
        "data": "2025-10-20"
    },
    {
        "id": "AC-269",
        "cidade": "Juazeiro do Norte",
        "avenida": "Rua São Pedro",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -7.22584,
        "lng": -39.31439,
        "data": "2024-06-03"
    },
    {
        "id": "AC-270",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.68685,
        "lng": -40.35194,
        "data": "2025-08-28"
    },
    {
        "id": "AC-271",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.68679,
        "lng": -40.35195,
        "data": "2024-02-08"
    },
    {
        "id": "AC-272",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -3.68656,
        "lng": -40.35186,
        "data": "2025-09-21"
    },
    {
        "id": "AC-273",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.68748,
        "lng": -40.35229,
        "data": "2025-04-05"
    },
    {
        "id": "AC-274",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.68679,
        "lng": -40.35236,
        "data": "2025-05-02"
    },
    {
        "id": "AC-275",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.68798,
        "lng": -40.35211,
        "data": "2024-03-27"
    },
    {
        "id": "AC-276",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.68738,
        "lng": -40.35211,
        "data": "2025-03-25"
    },
    {
        "id": "AC-277",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.68771,
        "lng": -40.35218,
        "data": "2025-01-31"
    },
    {
        "id": "AC-278",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.68746,
        "lng": -40.35194,
        "data": "2024-03-08"
    },
    {
        "id": "AC-279",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.68743,
        "lng": -40.35169,
        "data": "2025-11-03"
    },
    {
        "id": "AC-280",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.68671,
        "lng": -40.35221,
        "data": "2025-08-19"
    },
    {
        "id": "AC-281",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.68759,
        "lng": -40.35274,
        "data": "2024-05-12"
    },
    {
        "id": "AC-282",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.68783,
        "lng": -40.35253,
        "data": "2025-10-20"
    },
    {
        "id": "AC-283",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.68703,
        "lng": -40.35274,
        "data": "2024-04-05"
    },
    {
        "id": "AC-284",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.68742,
        "lng": -40.35239,
        "data": "2024-11-12"
    },
    {
        "id": "AC-285",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.68711,
        "lng": -40.35191,
        "data": "2024-07-15"
    },
    {
        "id": "AC-286",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -3.68718,
        "lng": -40.35195,
        "data": "2025-06-03"
    },
    {
        "id": "AC-287",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.68711,
        "lng": -40.35278,
        "data": "2025-11-08"
    },
    {
        "id": "AC-288",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.68753,
        "lng": -40.35156,
        "data": "2024-06-06"
    },
    {
        "id": "AC-289",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.68684,
        "lng": -40.35152,
        "data": "2025-03-24"
    },
    {
        "id": "AC-290",
        "cidade": "Sobral",
        "avenida": "Av. Dom José",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.68689,
        "lng": -40.35201,
        "data": "2025-09-17"
    },
    {
        "id": "AC-291",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.67649,
        "lng": -40.36914,
        "data": "2024-11-12"
    },
    {
        "id": "AC-292",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.67587,
        "lng": -40.36864,
        "data": "2025-01-11"
    },
    {
        "id": "AC-293",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.67671,
        "lng": -40.36893,
        "data": "2025-01-26"
    },
    {
        "id": "AC-294",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.67687,
        "lng": -40.36851,
        "data": "2025-09-11"
    },
    {
        "id": "AC-295",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.67635,
        "lng": -40.36832,
        "data": "2025-07-21"
    },
    {
        "id": "AC-296",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.67596,
        "lng": -40.36874,
        "data": "2024-10-18"
    },
    {
        "id": "AC-297",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.67636,
        "lng": -40.36842,
        "data": "2024-05-30"
    },
    {
        "id": "AC-298",
        "cidade": "Sobral",
        "avenida": "Av. Fernandes Távora",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.67644,
        "lng": -40.3686,
        "data": "2024-12-23"
    },
    {
        "id": "AC-299",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.69242,
        "lng": -40.37049,
        "data": "2025-01-30"
    },
    {
        "id": "AC-300",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -3.69217,
        "lng": -40.37051,
        "data": "2025-10-27"
    },
    {
        "id": "AC-301",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.69258,
        "lng": -40.37037,
        "data": "2025-12-13"
    },
    {
        "id": "AC-302",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.69219,
        "lng": -40.37105,
        "data": "2024-01-06"
    },
    {
        "id": "AC-303",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.69245,
        "lng": -40.37053,
        "data": "2025-07-15"
    },
    {
        "id": "AC-304",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.69202,
        "lng": -40.37069,
        "data": "2024-08-31"
    },
    {
        "id": "AC-305",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.69253,
        "lng": -40.37042,
        "data": "2025-04-13"
    },
    {
        "id": "AC-306",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.69187,
        "lng": -40.37024,
        "data": "2024-01-17"
    },
    {
        "id": "AC-307",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.69283,
        "lng": -40.37086,
        "data": "2025-03-15"
    },
    {
        "id": "AC-308",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.69219,
        "lng": -40.3705,
        "data": "2025-11-11"
    },
    {
        "id": "AC-309",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.69272,
        "lng": -40.37089,
        "data": "2025-07-11"
    },
    {
        "id": "AC-310",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.6933,
        "lng": -40.37054,
        "data": "2025-04-26"
    },
    {
        "id": "AC-311",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.69217,
        "lng": -40.37041,
        "data": "2024-12-31"
    },
    {
        "id": "AC-312",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.69243,
        "lng": -40.3708,
        "data": "2025-08-18"
    },
    {
        "id": "AC-313",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.69253,
        "lng": -40.3708,
        "data": "2024-12-12"
    },
    {
        "id": "AC-314",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.69243,
        "lng": -40.37066,
        "data": "2025-12-13"
    },
    {
        "id": "AC-315",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.69268,
        "lng": -40.37048,
        "data": "2024-02-07"
    },
    {
        "id": "AC-316",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.69252,
        "lng": -40.37042,
        "data": "2024-11-19"
    },
    {
        "id": "AC-317",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.6921,
        "lng": -40.37068,
        "data": "2025-04-29"
    },
    {
        "id": "AC-318",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.69251,
        "lng": -40.36988,
        "data": "2024-02-18"
    },
    {
        "id": "AC-319",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.6923,
        "lng": -40.37072,
        "data": "2025-03-23"
    },
    {
        "id": "AC-320",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.69203,
        "lng": -40.37089,
        "data": "2024-12-13"
    },
    {
        "id": "AC-321",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.69208,
        "lng": -40.37057,
        "data": "2024-09-30"
    },
    {
        "id": "AC-322",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.69231,
        "lng": -40.37107,
        "data": "2024-07-03"
    },
    {
        "id": "AC-323",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.69278,
        "lng": -40.37058,
        "data": "2024-11-09"
    },
    {
        "id": "AC-324",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.69306,
        "lng": -40.3703,
        "data": "2024-12-25"
    },
    {
        "id": "AC-325",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.69307,
        "lng": -40.3703,
        "data": "2025-03-21"
    },
    {
        "id": "AC-326",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.69262,
        "lng": -40.36971,
        "data": "2025-11-18"
    },
    {
        "id": "AC-327",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.68236,
        "lng": -40.34126,
        "data": "2024-02-01"
    },
    {
        "id": "AC-328",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.68168,
        "lng": -40.3411,
        "data": "2024-05-09"
    },
    {
        "id": "AC-329",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.68142,
        "lng": -40.34124,
        "data": "2025-08-03"
    },
    {
        "id": "AC-330",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.68184,
        "lng": -40.34147,
        "data": "2025-01-15"
    },
    {
        "id": "AC-331",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.6821,
        "lng": -40.34146,
        "data": "2025-02-11"
    },
    {
        "id": "AC-332",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.6821,
        "lng": -40.34126,
        "data": "2024-07-09"
    },
    {
        "id": "AC-333",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.68234,
        "lng": -40.3415,
        "data": "2024-09-23"
    },
    {
        "id": "AC-334",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.68206,
        "lng": -40.3417,
        "data": "2024-07-23"
    },
    {
        "id": "AC-335",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.6815,
        "lng": -40.34101,
        "data": "2024-03-30"
    },
    {
        "id": "AC-336",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.68171,
        "lng": -40.34223,
        "data": "2024-03-07"
    },
    {
        "id": "AC-337",
        "cidade": "Sobral",
        "avenida": "Av. Cleto Pontes",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.68225,
        "lng": -40.34158,
        "data": "2025-12-18"
    },
    {
        "id": "AC-338",
        "cidade": "Sobral",
        "avenida": "Av. Dr. Guarany",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.68435,
        "lng": -40.35821,
        "data": "2024-05-22"
    },
    {
        "id": "AC-339",
        "cidade": "Sobral",
        "avenida": "Av. Dr. Guarany",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.68446,
        "lng": -40.35808,
        "data": "2025-01-12"
    },
    {
        "id": "AC-340",
        "cidade": "Caucaia",
        "avenida": "Rodovia CE-085",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.70785,
        "lng": -38.67544,
        "data": "2024-03-08"
    },
    {
        "id": "AC-341",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73198,
        "lng": -38.65165,
        "data": "2025-02-23"
    },
    {
        "id": "AC-342",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73145,
        "lng": -38.65209,
        "data": "2025-04-05"
    },
    {
        "id": "AC-343",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.73193,
        "lng": -38.65191,
        "data": "2025-10-17"
    },
    {
        "id": "AC-344",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.73204,
        "lng": -38.65233,
        "data": "2024-02-26"
    },
    {
        "id": "AC-345",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73128,
        "lng": -38.65238,
        "data": "2024-11-26"
    },
    {
        "id": "AC-346",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.7313,
        "lng": -38.65209,
        "data": "2024-10-17"
    },
    {
        "id": "AC-347",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73137,
        "lng": -38.65219,
        "data": "2024-10-08"
    },
    {
        "id": "AC-348",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.7313,
        "lng": -38.6518,
        "data": "2025-10-18"
    },
    {
        "id": "AC-349",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73113,
        "lng": -38.65133,
        "data": "2025-09-11"
    },
    {
        "id": "AC-350",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -3.73189,
        "lng": -38.65136,
        "data": "2024-03-24"
    },
    {
        "id": "AC-351",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73099,
        "lng": -38.65185,
        "data": "2025-08-08"
    },
    {
        "id": "AC-352",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73196,
        "lng": -38.65173,
        "data": "2024-10-23"
    },
    {
        "id": "AC-353",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73167,
        "lng": -38.65221,
        "data": "2024-10-31"
    },
    {
        "id": "AC-354",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73205,
        "lng": -38.65184,
        "data": "2025-05-10"
    },
    {
        "id": "AC-355",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.7318,
        "lng": -38.65193,
        "data": "2024-12-19"
    },
    {
        "id": "AC-356",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73136,
        "lng": -38.65202,
        "data": "2024-04-18"
    },
    {
        "id": "AC-357",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73167,
        "lng": -38.65164,
        "data": "2024-05-24"
    },
    {
        "id": "AC-358",
        "cidade": "Caucaia",
        "avenida": "Av. Dom Lino Deodato",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73128,
        "lng": -38.65185,
        "data": "2025-03-04"
    },
    {
        "id": "AC-359",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73428,
        "lng": -38.63217,
        "data": "2024-11-16"
    },
    {
        "id": "AC-360",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.73494,
        "lng": -38.63184,
        "data": "2025-05-25"
    },
    {
        "id": "AC-361",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.73469,
        "lng": -38.63229,
        "data": "2025-06-01"
    },
    {
        "id": "AC-362",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73522,
        "lng": -38.63194,
        "data": "2024-02-21"
    },
    {
        "id": "AC-363",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.7351,
        "lng": -38.63151,
        "data": "2024-10-19"
    },
    {
        "id": "AC-364",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73567,
        "lng": -38.63216,
        "data": "2025-01-09"
    },
    {
        "id": "AC-365",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73497,
        "lng": -38.63232,
        "data": "2025-07-29"
    },
    {
        "id": "AC-366",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.72567,
        "lng": -38.6568,
        "data": "2025-07-17"
    },
    {
        "id": "AC-367",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.72565,
        "lng": -38.65621,
        "data": "2024-05-11"
    },
    {
        "id": "AC-368",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.72516,
        "lng": -38.65705,
        "data": "2025-07-25"
    },
    {
        "id": "AC-369",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.72492,
        "lng": -38.65723,
        "data": "2025-02-15"
    },
    {
        "id": "AC-370",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.72558,
        "lng": -38.657,
        "data": "2025-04-30"
    },
    {
        "id": "AC-371",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.72566,
        "lng": -38.65702,
        "data": "2024-12-01"
    },
    {
        "id": "AC-372",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.72524,
        "lng": -38.65712,
        "data": "2024-11-02"
    },
    {
        "id": "AC-373",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.72586,
        "lng": -38.65724,
        "data": "2025-07-30"
    },
    {
        "id": "AC-374",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.72571,
        "lng": -38.65636,
        "data": "2025-03-02"
    },
    {
        "id": "AC-375",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.72607,
        "lng": -38.65733,
        "data": "2025-09-03"
    },
    {
        "id": "AC-376",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.72627,
        "lng": -38.65688,
        "data": "2025-08-14"
    },
    {
        "id": "AC-377",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.72549,
        "lng": -38.65692,
        "data": "2025-10-06"
    },
    {
        "id": "AC-378",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.72561,
        "lng": -38.65763,
        "data": "2024-02-02"
    },
    {
        "id": "AC-379",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.72602,
        "lng": -38.65726,
        "data": "2024-11-17"
    },
    {
        "id": "AC-380",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.72581,
        "lng": -38.65682,
        "data": "2025-09-18"
    },
    {
        "id": "AC-381",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.72487,
        "lng": -38.65734,
        "data": "2024-05-21"
    },
    {
        "id": "AC-382",
        "cidade": "Caucaia",
        "avenida": "Av. Edson da Mota Carneiro",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.72597,
        "lng": -38.65706,
        "data": "2025-06-22"
    },
    {
        "id": "AC-383",
        "cidade": "Caucaia",
        "avenida": "Av. Central",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.69657,
        "lng": -38.68284,
        "data": "2025-07-13"
    },
    {
        "id": "AC-384",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.85832,
        "lng": -38.61913,
        "data": "2025-09-16"
    },
    {
        "id": "AC-385",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.87842,
        "lng": -38.62328,
        "data": "2024-10-31"
    },
    {
        "id": "AC-386",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.87842,
        "lng": -38.62408,
        "data": "2024-11-20"
    },
    {
        "id": "AC-387",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.87897,
        "lng": -38.62344,
        "data": "2024-10-21"
    },
    {
        "id": "AC-388",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.87809,
        "lng": -38.62311,
        "data": "2024-12-19"
    },
    {
        "id": "AC-389",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.87787,
        "lng": -38.62369,
        "data": "2024-03-21"
    },
    {
        "id": "AC-390",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.87872,
        "lng": -38.62318,
        "data": "2024-08-07"
    },
    {
        "id": "AC-391",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.87836,
        "lng": -38.62306,
        "data": "2024-05-20"
    },
    {
        "id": "AC-392",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.87803,
        "lng": -38.62311,
        "data": "2025-11-16"
    },
    {
        "id": "AC-393",
        "cidade": "Maracanaú",
        "avenida": "Av. Padre José Holanda",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.87832,
        "lng": -38.62362,
        "data": "2025-02-27"
    },
    {
        "id": "AC-394",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.87102,
        "lng": -38.61212,
        "data": "2025-07-17"
    },
    {
        "id": "AC-395",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.87084,
        "lng": -38.61202,
        "data": "2025-05-03"
    },
    {
        "id": "AC-396",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.87136,
        "lng": -38.61251,
        "data": "2025-10-23"
    },
    {
        "id": "AC-397",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.87041,
        "lng": -38.61177,
        "data": "2025-07-01"
    },
    {
        "id": "AC-398",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.87105,
        "lng": -38.61269,
        "data": "2025-03-03"
    },
    {
        "id": "AC-399",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.87087,
        "lng": -38.61212,
        "data": "2025-05-22"
    },
    {
        "id": "AC-400",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.87076,
        "lng": -38.61143,
        "data": "2024-02-08"
    },
    {
        "id": "AC-401",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.87052,
        "lng": -38.61197,
        "data": "2024-10-18"
    },
    {
        "id": "AC-402",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.87151,
        "lng": -38.61185,
        "data": "2025-05-31"
    },
    {
        "id": "AC-403",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.87119,
        "lng": -38.61196,
        "data": "2025-04-14"
    },
    {
        "id": "AC-404",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.87135,
        "lng": -38.61248,
        "data": "2024-10-29"
    },
    {
        "id": "AC-405",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.87157,
        "lng": -38.61226,
        "data": "2025-03-13"
    },
    {
        "id": "AC-406",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.87111,
        "lng": -38.61201,
        "data": "2024-05-23"
    },
    {
        "id": "AC-407",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.87175,
        "lng": -38.61189,
        "data": "2024-08-29"
    },
    {
        "id": "AC-408",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.87124,
        "lng": -38.61192,
        "data": "2025-08-09"
    },
    {
        "id": "AC-409",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.87046,
        "lng": -38.61196,
        "data": "2025-11-14"
    },
    {
        "id": "AC-410",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.87079,
        "lng": -38.61181,
        "data": "2025-12-21"
    },
    {
        "id": "AC-411",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.87093,
        "lng": -38.61257,
        "data": "2025-01-11"
    },
    {
        "id": "AC-412",
        "cidade": "Maracanaú",
        "avenida": "Av. IV",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.87116,
        "lng": -38.61214,
        "data": "2025-04-10"
    },
    {
        "id": "AC-413",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.86267,
        "lng": -38.58652,
        "data": "2025-07-04"
    },
    {
        "id": "AC-414",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.86278,
        "lng": -38.58714,
        "data": "2024-03-24"
    },
    {
        "id": "AC-415",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.86344,
        "lng": -38.58657,
        "data": "2024-04-24"
    },
    {
        "id": "AC-416",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.86257,
        "lng": -38.58632,
        "data": "2025-07-03"
    },
    {
        "id": "AC-417",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.86283,
        "lng": -38.58626,
        "data": "2025-11-27"
    },
    {
        "id": "AC-418",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.86286,
        "lng": -38.58603,
        "data": "2025-04-01"
    },
    {
        "id": "AC-419",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.86286,
        "lng": -38.58687,
        "data": "2025-07-31"
    },
    {
        "id": "AC-420",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.86263,
        "lng": -38.58636,
        "data": "2025-02-09"
    },
    {
        "id": "AC-421",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.863,
        "lng": -38.58645,
        "data": "2024-02-16"
    },
    {
        "id": "AC-422",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.86352,
        "lng": -38.58623,
        "data": "2024-03-11"
    },
    {
        "id": "AC-423",
        "cidade": "Maracanaú",
        "avenida": "Av. Wilson Camurça",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.8626,
        "lng": -38.58654,
        "data": "2024-05-18"
    },
    {
        "id": "AC-424",
        "cidade": "Maracanaú",
        "avenida": "Av. Dr. Almir Pinto",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.89047,
        "lng": -38.65107,
        "data": "2025-04-04"
    },
    {
        "id": "AC-425",
        "cidade": "Maracanaú",
        "avenida": "Av. Dr. Almir Pinto",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.8905,
        "lng": -38.65154,
        "data": "2024-05-16"
    },
    {
        "id": "AC-426",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-040",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.95541,
        "lng": -38.3841,
        "data": "2025-06-25"
    },
    {
        "id": "AC-427",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-040",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.95495,
        "lng": -38.38343,
        "data": "2024-11-01"
    },
    {
        "id": "AC-428",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -4.09221,
        "lng": -38.50841,
        "data": "2024-09-10"
    },
    {
        "id": "AC-429",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -4.09216,
        "lng": -38.50796,
        "data": "2024-02-02"
    },
    {
        "id": "AC-430",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -4.09187,
        "lng": -38.50834,
        "data": "2024-09-03"
    },
    {
        "id": "AC-431",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -4.09197,
        "lng": -38.50788,
        "data": "2025-11-19"
    },
    {
        "id": "AC-432",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -4.09202,
        "lng": -38.50808,
        "data": "2025-03-25"
    },
    {
        "id": "AC-433",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -4.09198,
        "lng": -38.50779,
        "data": "2024-05-23"
    },
    {
        "id": "AC-434",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -4.09227,
        "lng": -38.50801,
        "data": "2024-11-22"
    },
    {
        "id": "AC-435",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -4.09256,
        "lng": -38.5083,
        "data": "2024-11-05"
    },
    {
        "id": "AC-436",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -4.09143,
        "lng": -38.50856,
        "data": "2024-11-03"
    },
    {
        "id": "AC-437",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -4.09207,
        "lng": -38.50753,
        "data": "2025-10-03"
    },
    {
        "id": "AC-438",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -4.0922,
        "lng": -38.50842,
        "data": "2025-10-20"
    },
    {
        "id": "AC-439",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -4.09231,
        "lng": -38.50857,
        "data": "2025-02-22"
    },
    {
        "id": "AC-440",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -4.0918,
        "lng": -38.50773,
        "data": "2024-09-03"
    },
    {
        "id": "AC-441",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -4.09184,
        "lng": -38.50822,
        "data": "2024-02-29"
    },
    {
        "id": "AC-442",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -4.09273,
        "lng": -38.5083,
        "data": "2025-02-01"
    },
    {
        "id": "AC-443",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -4.09199,
        "lng": -38.5078,
        "data": "2025-01-14"
    },
    {
        "id": "AC-444",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -4.0915,
        "lng": -38.50767,
        "data": "2025-01-21"
    },
    {
        "id": "AC-445",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -4.09223,
        "lng": -38.50845,
        "data": "2025-08-24"
    },
    {
        "id": "AC-446",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -4.09208,
        "lng": -38.50847,
        "data": "2024-11-06"
    },
    {
        "id": "AC-447",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -4.09195,
        "lng": -38.50802,
        "data": "2025-05-05"
    },
    {
        "id": "AC-448",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -4.0915,
        "lng": -38.5083,
        "data": "2024-09-02"
    },
    {
        "id": "AC-449",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-040",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.87611,
        "lng": -38.44076,
        "data": "2024-11-11"
    },
    {
        "id": "AC-450",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-040",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.87603,
        "lng": -38.44056,
        "data": "2025-04-25"
    },
    {
        "id": "AC-451",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-085",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.61872,
        "lng": -38.89117,
        "data": "2024-08-14"
    },
    {
        "id": "AC-452",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73085,
        "lng": -38.78381,
        "data": "2025-03-03"
    },
    {
        "id": "AC-453",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73105,
        "lng": -38.78381,
        "data": "2024-09-08"
    },
    {
        "id": "AC-454",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73155,
        "lng": -38.784,
        "data": "2025-05-15"
    },
    {
        "id": "AC-455",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73048,
        "lng": -38.78411,
        "data": "2024-12-26"
    },
    {
        "id": "AC-456",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73071,
        "lng": -38.78348,
        "data": "2025-10-19"
    },
    {
        "id": "AC-457",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73057,
        "lng": -38.78412,
        "data": "2025-11-15"
    },
    {
        "id": "AC-458",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.73095,
        "lng": -38.78399,
        "data": "2024-03-10"
    },
    {
        "id": "AC-459",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.73101,
        "lng": -38.78405,
        "data": "2024-03-02"
    },
    {
        "id": "AC-460",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73141,
        "lng": -38.78437,
        "data": "2025-11-06"
    },
    {
        "id": "AC-461",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73105,
        "lng": -38.784,
        "data": "2024-01-18"
    },
    {
        "id": "AC-462",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-222",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73125,
        "lng": -38.78405,
        "data": "2025-05-29"
    },
    {
        "id": "AC-463",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.99212,
        "lng": -38.61835,
        "data": "2024-04-19"
    },
    {
        "id": "AC-464",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.99161,
        "lng": -38.61822,
        "data": "2025-06-23"
    },
    {
        "id": "AC-465",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.992,
        "lng": -38.61768,
        "data": "2025-01-17"
    },
    {
        "id": "AC-466",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.99162,
        "lng": -38.6181,
        "data": "2024-11-03"
    },
    {
        "id": "AC-467",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.99228,
        "lng": -38.61863,
        "data": "2024-04-05"
    },
    {
        "id": "AC-468",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.99228,
        "lng": -38.61781,
        "data": "2025-12-20"
    },
    {
        "id": "AC-469",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.9918,
        "lng": -38.61762,
        "data": "2025-08-02"
    },
    {
        "id": "AC-470",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.99122,
        "lng": -38.61811,
        "data": "2024-08-23"
    },
    {
        "id": "AC-471",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.99183,
        "lng": -38.61731,
        "data": "2024-10-04"
    },
    {
        "id": "AC-472",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.9919,
        "lng": -38.61797,
        "data": "2025-07-31"
    },
    {
        "id": "AC-473",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.9921,
        "lng": -38.61815,
        "data": "2024-07-31"
    },
    {
        "id": "AC-474",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.99253,
        "lng": -38.61832,
        "data": "2024-03-19"
    },
    {
        "id": "AC-475",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.99215,
        "lng": -38.61755,
        "data": "2025-11-24"
    },
    {
        "id": "AC-476",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.99176,
        "lng": -38.61818,
        "data": "2025-12-06"
    },
    {
        "id": "AC-477",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.99207,
        "lng": -38.61842,
        "data": "2024-04-10"
    },
    {
        "id": "AC-478",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.99263,
        "lng": -38.61774,
        "data": "2025-09-01"
    },
    {
        "id": "AC-479",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.99251,
        "lng": -38.61762,
        "data": "2025-04-06"
    },
    {
        "id": "AC-480",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.99232,
        "lng": -38.61798,
        "data": "2024-07-09"
    },
    {
        "id": "AC-481",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.99224,
        "lng": -38.6185,
        "data": "2024-10-29"
    },
    {
        "id": "AC-482",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.99182,
        "lng": -38.61856,
        "data": "2025-01-24"
    },
    {
        "id": "AC-483",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.99213,
        "lng": -38.61851,
        "data": "2025-01-04"
    },
    {
        "id": "AC-484",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.99196,
        "lng": -38.61797,
        "data": "2024-10-03"
    },
    {
        "id": "AC-485",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.99191,
        "lng": -38.61793,
        "data": "2025-07-22"
    },
    {
        "id": "AC-486",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Queda de Moto",
        "severidade": "Fatal",
        "lat": -3.99212,
        "lng": -38.61801,
        "data": "2024-04-05"
    },
    {
        "id": "AC-487",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.99253,
        "lng": -38.61837,
        "data": "2024-10-25"
    },
    {
        "id": "AC-488",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.99255,
        "lng": -38.61767,
        "data": "2024-09-05"
    },
    {
        "id": "AC-489",
        "cidade": "Rodovias",
        "avenida": "Rodovia CE-060",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.99216,
        "lng": -38.61808,
        "data": "2024-10-02"
    },
    {
        "id": "AC-490",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.73468,
        "lng": -38.59447,
        "data": "2024-10-09"
    },
    {
        "id": "AC-491",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.73498,
        "lng": -38.59474,
        "data": "2024-09-09"
    },
    {
        "id": "AC-492",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.7346,
        "lng": -38.59555,
        "data": "2024-04-19"
    },
    {
        "id": "AC-493",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73447,
        "lng": -38.59496,
        "data": "2025-01-24"
    },
    {
        "id": "AC-494",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73437,
        "lng": -38.59536,
        "data": "2024-05-19"
    },
    {
        "id": "AC-495",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73471,
        "lng": -38.59436,
        "data": "2024-11-17"
    },
    {
        "id": "AC-496",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.7343,
        "lng": -38.59459,
        "data": "2025-08-12"
    },
    {
        "id": "AC-497",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73442,
        "lng": -38.59537,
        "data": "2025-01-08"
    },
    {
        "id": "AC-498",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73403,
        "lng": -38.59459,
        "data": "2024-07-03"
    },
    {
        "id": "AC-499",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.73476,
        "lng": -38.59556,
        "data": "2024-08-02"
    },
    {
        "id": "AC-500",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.73482,
        "lng": -38.59487,
        "data": "2025-11-20"
    },
    {
        "id": "AC-501",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.7352,
        "lng": -38.595,
        "data": "2025-03-09"
    },
    {
        "id": "AC-502",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.73447,
        "lng": -38.59512,
        "data": "2025-08-19"
    },
    {
        "id": "AC-503",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.73496,
        "lng": -38.59467,
        "data": "2025-07-10"
    },
    {
        "id": "AC-504",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.73348,
        "lng": -38.59476,
        "data": "2025-08-31"
    },
    {
        "id": "AC-505",
        "cidade": "Fortaleza",
        "avenida": "Av. Mister Hull (Km 3)",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -3.73459,
        "lng": -38.5951,
        "data": "2024-06-19"
    },
    {
        "id": "AC-506",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.75305,
        "lng": -38.48507,
        "data": "2024-12-05"
    },
    {
        "id": "AC-507",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.75252,
        "lng": -38.4851,
        "data": "2024-08-15"
    },
    {
        "id": "AC-508",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.75358,
        "lng": -38.48504,
        "data": "2024-08-14"
    },
    {
        "id": "AC-509",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.75342,
        "lng": -38.48485,
        "data": "2025-12-08"
    },
    {
        "id": "AC-510",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Atropelamento",
        "severidade": "Fatal",
        "lat": -3.7534,
        "lng": -38.485,
        "data": "2024-10-29"
    },
    {
        "id": "AC-511",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.7539,
        "lng": -38.48448,
        "data": "2024-12-22"
    },
    {
        "id": "AC-512",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.7532,
        "lng": -38.48452,
        "data": "2024-12-22"
    },
    {
        "id": "AC-513",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.75349,
        "lng": -38.48493,
        "data": "2024-03-09"
    },
    {
        "id": "AC-514",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Colisão Traseira",
        "severidade": "Fatal",
        "lat": -3.75327,
        "lng": -38.48416,
        "data": "2025-10-25"
    },
    {
        "id": "AC-515",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.75233,
        "lng": -38.48445,
        "data": "2025-06-12"
    },
    {
        "id": "AC-516",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.7529,
        "lng": -38.48481,
        "data": "2024-08-25"
    },
    {
        "id": "AC-517",
        "cidade": "Fortaleza",
        "avenida": "Av. Washington Soares (Eng. Santana Jr.)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.75279,
        "lng": -38.48567,
        "data": "2025-02-09"
    },
    {
        "id": "AC-518",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.82033,
        "lng": -38.60788,
        "data": "2025-03-15"
    },
    {
        "id": "AC-519",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.82159,
        "lng": -38.6075,
        "data": "2025-08-14"
    },
    {
        "id": "AC-520",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.82024,
        "lng": -38.60743,
        "data": "2024-07-20"
    },
    {
        "id": "AC-521",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.82131,
        "lng": -38.60792,
        "data": "2025-10-16"
    },
    {
        "id": "AC-522",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.82117,
        "lng": -38.60759,
        "data": "2024-12-22"
    },
    {
        "id": "AC-523",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.82131,
        "lng": -38.60758,
        "data": "2025-09-21"
    },
    {
        "id": "AC-524",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.82162,
        "lng": -38.6084,
        "data": "2024-11-08"
    },
    {
        "id": "AC-525",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.82068,
        "lng": -38.60771,
        "data": "2025-03-04"
    },
    {
        "id": "AC-526",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.82153,
        "lng": -38.60836,
        "data": "2025-10-12"
    },
    {
        "id": "AC-527",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.82197,
        "lng": -38.60823,
        "data": "2025-07-22"
    },
    {
        "id": "AC-528",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.82083,
        "lng": -38.6077,
        "data": "2025-09-26"
    },
    {
        "id": "AC-529",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.82061,
        "lng": -38.60786,
        "data": "2024-07-18"
    },
    {
        "id": "AC-530",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.82058,
        "lng": -38.60896,
        "data": "2025-02-22"
    },
    {
        "id": "AC-531",
        "cidade": "Fortaleza",
        "avenida": "Av. Osório de Paiva (Siqueira II)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.82119,
        "lng": -38.60844,
        "data": "2024-06-20"
    },
    {
        "id": "AC-532",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -7.22843,
        "lng": -39.32096,
        "data": "2024-02-03"
    },
    {
        "id": "AC-533",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22859,
        "lng": -39.32041,
        "data": "2025-08-02"
    },
    {
        "id": "AC-534",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -7.22854,
        "lng": -39.32184,
        "data": "2025-08-09"
    },
    {
        "id": "AC-535",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Colisão Traseira",
        "severidade": "Danos Materiais",
        "lat": -7.22786,
        "lng": -39.32044,
        "data": "2025-07-09"
    },
    {
        "id": "AC-536",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -7.22846,
        "lng": -39.32108,
        "data": "2024-08-11"
    },
    {
        "id": "AC-537",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -7.22835,
        "lng": -39.32101,
        "data": "2024-10-31"
    },
    {
        "id": "AC-538",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -7.22844,
        "lng": -39.32106,
        "data": "2025-03-25"
    },
    {
        "id": "AC-539",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -7.22839,
        "lng": -39.32112,
        "data": "2025-08-25"
    },
    {
        "id": "AC-540",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -7.22885,
        "lng": -39.32187,
        "data": "2024-06-18"
    },
    {
        "id": "AC-541",
        "cidade": "Juazeiro do Norte",
        "avenida": "Av. Padre Cícero (Km 4)",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -7.22914,
        "lng": -39.32157,
        "data": "2025-08-06"
    },
    {
        "id": "AC-542",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.6937,
        "lng": -40.37473,
        "data": "2025-12-21"
    },
    {
        "id": "AC-543",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.69367,
        "lng": -40.37438,
        "data": "2025-11-26"
    },
    {
        "id": "AC-544",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.69343,
        "lng": -40.37517,
        "data": "2024-03-01"
    },
    {
        "id": "AC-545",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.69256,
        "lng": -40.37504,
        "data": "2024-09-12"
    },
    {
        "id": "AC-546",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.69327,
        "lng": -40.3747,
        "data": "2025-05-16"
    },
    {
        "id": "AC-547",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.69306,
        "lng": -40.37445,
        "data": "2025-04-07"
    },
    {
        "id": "AC-548",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.69273,
        "lng": -40.3746,
        "data": "2025-06-11"
    },
    {
        "id": "AC-549",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.6935,
        "lng": -40.37576,
        "data": "2025-05-14"
    },
    {
        "id": "AC-550",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.69352,
        "lng": -40.37496,
        "data": "2025-04-14"
    },
    {
        "id": "AC-551",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Queda de Moto",
        "severidade": "Danos Materiais",
        "lat": -3.69401,
        "lng": -40.37557,
        "data": "2025-02-11"
    },
    {
        "id": "AC-552",
        "cidade": "Sobral",
        "avenida": "Av. John Sanford (Junco Sul)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.6934,
        "lng": -40.37452,
        "data": "2024-11-26"
    },
    {
        "id": "AC-553",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -3.73881,
        "lng": -38.66535,
        "data": "2025-05-11"
    },
    {
        "id": "AC-554",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.73877,
        "lng": -38.66594,
        "data": "2024-04-11"
    },
    {
        "id": "AC-555",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.73964,
        "lng": -38.66565,
        "data": "2025-03-27"
    },
    {
        "id": "AC-556",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.74003,
        "lng": -38.66471,
        "data": "2025-10-27"
    },
    {
        "id": "AC-557",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -3.7393,
        "lng": -38.6641,
        "data": "2025-11-01"
    },
    {
        "id": "AC-558",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73908,
        "lng": -38.6649,
        "data": "2024-02-23"
    },
    {
        "id": "AC-559",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.73929,
        "lng": -38.66478,
        "data": "2025-03-15"
    },
    {
        "id": "AC-560",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Capotamento",
        "severidade": "Fatal",
        "lat": -3.73943,
        "lng": -38.66564,
        "data": "2024-03-20"
    },
    {
        "id": "AC-561",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73881,
        "lng": -38.66479,
        "data": "2024-01-09"
    },
    {
        "id": "AC-562",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Capotamento",
        "severidade": "Danos Materiais",
        "lat": -3.7393,
        "lng": -38.66584,
        "data": "2025-12-11"
    },
    {
        "id": "AC-563",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73892,
        "lng": -38.66491,
        "data": "2024-04-15"
    },
    {
        "id": "AC-564",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Colisão Lateral",
        "severidade": "Fatal",
        "lat": -3.73937,
        "lng": -38.66412,
        "data": "2025-10-18"
    },
    {
        "id": "AC-565",
        "cidade": "Caucaia",
        "avenida": "Rodovia BR-222 (Acesso)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.73881,
        "lng": -38.66501,
        "data": "2025-09-16"
    },
    {
        "id": "AC-566",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.86129,
        "lng": -38.6154,
        "data": "2025-02-25"
    },
    {
        "id": "AC-567",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.86137,
        "lng": -38.61534,
        "data": "2024-05-23"
    },
    {
        "id": "AC-568",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -3.86099,
        "lng": -38.61566,
        "data": "2024-11-18"
    },
    {
        "id": "AC-569",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.86092,
        "lng": -38.61529,
        "data": "2025-07-20"
    },
    {
        "id": "AC-570",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.86164,
        "lng": -38.61547,
        "data": "2025-11-05"
    },
    {
        "id": "AC-571",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -3.86082,
        "lng": -38.61518,
        "data": "2025-02-05"
    },
    {
        "id": "AC-572",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Colisão Lateral",
        "severidade": "Danos Materiais",
        "lat": -3.86103,
        "lng": -38.6149,
        "data": "2025-05-21"
    },
    {
        "id": "AC-573",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -3.86122,
        "lng": -38.61481,
        "data": "2025-06-24"
    },
    {
        "id": "AC-574",
        "cidade": "Maracanaú",
        "avenida": "Av. Mendel Steinbruch (Ceasa Norte)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -3.86096,
        "lng": -38.61504,
        "data": "2024-05-15"
    },
    {
        "id": "AC-575",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -4.05069,
        "lng": -38.5114,
        "data": "2025-11-30"
    },
    {
        "id": "AC-576",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -4.04975,
        "lng": -38.51153,
        "data": "2024-01-18"
    },
    {
        "id": "AC-577",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -4.05005,
        "lng": -38.51203,
        "data": "2025-02-11"
    },
    {
        "id": "AC-578",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Capotamento",
        "severidade": "Com Vítima",
        "lat": -4.05069,
        "lng": -38.51203,
        "data": "2025-03-09"
    },
    {
        "id": "AC-579",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -4.05004,
        "lng": -38.51212,
        "data": "2024-06-05"
    },
    {
        "id": "AC-580",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Colisão Lateral",
        "severidade": "Com Vítima",
        "lat": -4.05006,
        "lng": -38.51164,
        "data": "2024-06-08"
    },
    {
        "id": "AC-581",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -4.05044,
        "lng": -38.5121,
        "data": "2024-11-13"
    },
    {
        "id": "AC-582",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -4.05025,
        "lng": -38.51276,
        "data": "2024-09-07"
    },
    {
        "id": "AC-583",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Queda de Moto",
        "severidade": "Com Vítima",
        "lat": -4.04958,
        "lng": -38.51174,
        "data": "2024-02-26"
    },
    {
        "id": "AC-584",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -4.0503,
        "lng": -38.51124,
        "data": "2024-01-13"
    },
    {
        "id": "AC-585",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -4.0502,
        "lng": -38.51274,
        "data": "2025-06-19"
    },
    {
        "id": "AC-586",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -4.05089,
        "lng": -38.5121,
        "data": "2024-05-09"
    },
    {
        "id": "AC-587",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Atropelamento",
        "severidade": "Danos Materiais",
        "lat": -4.05,
        "lng": -38.51295,
        "data": "2024-01-31"
    },
    {
        "id": "AC-588",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Colisão Traseira",
        "severidade": "Com Vítima",
        "lat": -4.05025,
        "lng": -38.51158,
        "data": "2025-08-13"
    },
    {
        "id": "AC-589",
        "cidade": "Rodovias",
        "avenida": "Rodovia BR-116 (Itaitinga)",
        "tipo": "Atropelamento",
        "severidade": "Com Vítima",
        "lat": -4.05039,
        "lng": -38.5124,
        "data": "2025-05-26"
    }
];

// ==========================================================================
// APPLICATION INITIALIZATION & CONFIGURATION
// ==========================================================================

let map;
let radarMarkers = [];
let accidentMarkers = [];
let heatmapCircles = [];

let activeLayers = {
    radares: true,
    acidentes: true
};
let isHeatmapActive = false;

// Chart references
let scatterChart = null;
let topRadarsChart = null;
let severityChart = null;

// Global state variables
let selectedRadar = null;

// Simulator variables (original state values)
let simSpeedLimit = 50;
let simTolerance = 7;
let simStrategy = "seguranca"; // "seguranca" ou "arrecadacao"

// Document Ready
document.addEventListener("DOMContentLoaded", () => {
    initDashboard();
});

async function initDashboard() {
    try {
        await loadCSVData();
        console.log("CSV datasets loaded and parsed successfully from local server!");
    } catch (err) {
        console.warn("Failed to load CSV dynamically (using precompiled fallback):", err);
    }

    // 0. Populate Avenues Dropdown dynamically
    populateAvenuesDropdown();

    // 1. Load general stats
    calculateGeneralStats();
    
    // 2. Initialize Leaflet Map
    initMap();
    
    // 3. Render Leaflet elements
    renderMapElements();
    
    // 4. Initialize Analytics Charts
    initCharts();
    
    // 5. Run initial simulation to sync controls
    updateSimulation();
}

async function loadCSVData() {
    const resRadares = await fetch('data/radares_ceara.csv');
    if (!resRadares.ok) throw new Error(`HTTP error! status: ${resRadares.status}`);
    const textRadares = await resRadares.text();
    
    const resAcidentes = await fetch('data/acidentes_ceara.csv');
    if (!resAcidentes.ok) throw new Error(`HTTP error! status: ${resAcidentes.status}`);
    const textAcidentes = await resAcidentes.text();
    
    const parsedRadares = parseCSV(textRadares);
    const parsedAcidentes = parseCSV(textAcidentes);
    
    if (parsedRadares.length > 0) {
        RADARES = parsedRadares.map(row => ({
            id: row.id,
            cidade: row.cidade,
            avenida: row.avenida,
            localizacao: row.localizacao,
            lat: parseFloat(row.latitude),
            lng: parseFloat(row.longitude),
            velocidade_limite: parseInt(row.velocidade_limite),
            multas_anuais: parseInt(row.multas_anuais),
            faturamento_estimado: parseInt(row.faturamento_estimado_anual_rs),
            acidentes_3anos: parseInt(row.acidentes_no_entorno_3anos),
            obitos_3anos: parseInt(row.obitos_no_entorno_3anos),
            classificacao: row.classificacao,
            descricao: row.descricao
        }));
    }
    
    if (parsedAcidentes.length > 0) {
        ACIDENTES = parsedAcidentes.map(row => ({
            id: row.id,
            cidade: row.cidade,
            avenida: row.avenida,
            tipo: row.tipo,
            severidade: row.severidade,
            lat: parseFloat(row.latitude),
            lng: parseFloat(row.longitude),
            data: row.data
        }));
    }
}

function parseCSV(text) {
    const lines = text.split(/\r?\n/);
    if (lines.length === 0) return [];
    
    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
    
    const result = [];
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        const values = [];
        let currentValue = '';
        let inQuotes = false;
        
        for (let j = 0; j < line.length; j++) {
            const char = line[j];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(currentValue.trim().replace(/^"|"$/g, ''));
                currentValue = '';
            } else {
                currentValue += char;
            }
        }
        values.push(currentValue.trim().replace(/^"|"$/g, ''));
        
        if (values.length >= headers.length) {
            const obj = {};
            headers.forEach((header, index) => {
                obj[header] = values[index];
            });
            result.push(obj);
        }
    }
    return result;
}

// ==========================================================================
// AVENUE DROPDOWN POPULATOR & CITY FILTER LOGIC
// ==========================================================================

function populateAvenuesDropdown() {
    const filterCidade = document.getElementById("filter-cidade").value;
    const selectAve = document.getElementById("filter-avenida");
    
    // Clear existing options except the first one
    selectAve.innerHTML = '<option value="all">Todas as vias monitoradas</option>';

    // Get all unique avenues for the selected city (or all cities)
    const avenues = new Set();
    RADARES.forEach(rad => {
        if (filterCidade === "all" || rad.cidade === filterCidade) {
            avenues.add(rad.avenida);
        }
    });
    ACIDENTES.forEach(ac => {
        if (filterCidade === "all" || ac.cidade === filterCidade) {
            avenues.add(ac.avenida);
        }
    });

    // Sort and add new options
    Array.from(avenues).sort().forEach(ave => {
        const option = document.createElement("option");
        option.value = ave;
        option.textContent = ave;
        selectAve.appendChild(option);
    });
    
    // Reset selection to all
    selectAve.value = "all";
}

function onCityFilterChange() {
    // 1. Rebuild avenues dropdown
    populateAvenuesDropdown();

    // 2. Reset selected radar
    selectedRadar = null;
    document.getElementById("radar-detail-placeholder").classList.remove("hidden");
    document.getElementById("radar-detail-content").classList.add("hidden");

    // 3. Zoom and Pan map to appropriate bounds/center
    const filterCidade = document.getElementById("filter-cidade").value;
    let center = [-5.0000, -39.5000];
    let zoom = 8;

    if (filterCidade === "Fortaleza") {
        center = [-3.7319, -38.5267];
        zoom = 12;
    } else if (filterCidade === "Juazeiro do Norte") {
        center = [-7.2244, -39.3135];
        zoom = 13;
    } else if (filterCidade === "Sobral") {
        center = [-3.6888, -40.3498];
        zoom = 13;
    } else if (filterCidade === "Caucaia") {
        center = [-3.7300, -38.6500];
        zoom = 12;
    } else if (filterCidade === "Maracanaú") {
        center = [-3.8744, -38.6258];
        zoom = 13;
    } else if (filterCidade === "Rodovias") {
        center = [-4.0000, -38.4500];
        zoom = 10;
    }

    if (map) {
        map.flyTo(center, zoom, { animate: true, duration: 1.5 });
    }

    // 4. Update data views
    applyFilters();
}

// ==========================================================================
// STATISTICS CALCULATOR
// ==========================================================================

function calculateGeneralStats() {
    const filterCidade = document.getElementById("filter-cidade").value;
    const filterAve = document.getElementById("filter-avenida").value;
    const filterClass = document.getElementById("filter-classificacao").value;

    const filteredRadares = RADARES.filter(rad => {
        if (filterCidade !== "all" && rad.cidade !== filterCidade) return false;
        if (filterAve !== "all" && rad.avenida !== filterAve) return false;
        if (filterClass !== "all" && rad.classificacao !== filterClass) return false;
        return true;
    });

    const filteredAcidentes = ACIDENTES.filter(ac => {
        if (filterCidade !== "all" && ac.cidade !== filterCidade) return false;
        if (filterAve !== "all" && ac.avenida !== filterAve) return false;
        return true;
    });

    const totalRadares = filteredRadares.length;
    const totalMultas = filteredRadares.reduce((acc, rad) => acc + rad.multas_anuais, 0);
    const totalReceita = filteredRadares.reduce((acc, rad) => acc + rad.faturamento_estimado, 0);
    const totalAcidentes = filteredAcidentes.length;
    const totalMortes = filteredAcidentes.filter(ac => ac.severidade === "Fatal").length;

    const radaresEficientes = filteredRadares.filter(rad => rad.classificacao === "Salva-Vidas" || rad.acidentes_3anos > 10).length;
    const eficiencia = totalRadares > 0 ? Math.round((radaresEficientes / totalRadares) * 100) : 0;

    const getVal = (id) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const valText = el.innerText.replace(/\./g, '').replace(/,/g, '.');
        const parsed = parseInt(valText);
        return isNaN(parsed) ? 0 : parsed;
    };
    
    const currentRadares = getVal("val-radares");
    const currentMultas = getVal("val-multas");
    const currentAcidentes = getVal("val-acidentes");
    const currentMortes = getVal("val-mortes");

    animateValue("val-radares", currentRadares, totalRadares, 500);
    animateValue("val-multas", currentMultas, totalMultas, 800, true);
    
    const recEl = document.getElementById("val-receita");
    if (recEl) {
        recEl.innerText = `R$ ${(totalReceita / 1000000).toFixed(1)}M`;
    }
    
    animateValue("val-acidentes", currentAcidentes, totalAcidentes, 600);
    animateValue("val-mortes", currentMortes, totalMortes, 500);
    
    const efEl = document.getElementById("val-eficiencia");
    if (efEl) {
        efEl.innerText = `${eficiencia}%`;
    }
}

function animateValue(id, start, end, duration, formatNumber = false) {
    const obj = document.getElementById(id);
    if (!obj) return;
    
    const range = end - start;
    if (range === 0) {
        if (formatNumber) {
            obj.innerText = end.toLocaleString('pt-BR');
        } else {
            obj.innerText = end;
        }
        return;
    }
    const minTimer = 50;
    let stepTime = Math.abs(Math.floor(duration / range));
    stepTime = Math.max(stepTime, minTimer);
    
    const startTime = new Date().getTime();
    const endTime = startTime + duration;
    let timer;
    
    function run() {
        const now = new Date().getTime();
        const remaining = Math.max((endTime - now) / duration, 0);
        const value = Math.round(end - (remaining * range));
        
        if (formatNumber) {
            obj.innerText = value.toLocaleString('pt-BR');
        } else {
            obj.innerText = value;
        }
        
        if (value == end) {
            clearInterval(timer);
        }
    }
    
    timer = setInterval(run, stepTime);
    run();
}

// ==========================================================================
// INTERACTIVE MAP (LEAFLET.JS)
// ==========================================================================

function initMap() {
    // Center of Ceara coordinates (initial state)
    map = L.map("map", {
        center: [-5.0000, -39.5000],
        zoom: 8,
        zoomControl: true,
        attributionControl: false
    });

    // Premium dark-themed map tiles (CartoDB Dark Matter)
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        subdomains: "abcd"
    }).addTo(map);
}

function renderMapElements() {
    radarMarkers.forEach(m => map.removeLayer(m));
    accidentMarkers.forEach(m => map.removeLayer(m));
    heatmapCircles.forEach(m => map.removeLayer(m));
    
    radarMarkers = [];
    accidentMarkers = [];
    heatmapCircles = [];

    const filterCidade = document.getElementById("filter-cidade").value;
    const filterAve = document.getElementById("filter-avenida").value;
    const filterClass = document.getElementById("filter-classificacao").value;

    // 1. Render Radares
    if (activeLayers.radares) {
        RADARES.forEach(rad => {
            if (filterCidade !== "all" && rad.cidade !== filterCidade) return;
            if (filterAve !== "all" && rad.avenida !== filterAve) return;
            if (filterClass !== "all" && rad.classificacao !== filterClass) return;

            let colorClass = "low-fine";
            if (rad.multas_anuais > 30000) {
                colorClass = "high-fine";
            } else if (rad.multas_anuais >= 15000) {
                colorClass = "med-fine";
            }

            const size = rad.multas_anuais > 30000 ? 18 : (rad.multas_anuais >= 15000 ? 14 : 10);
            const radarIcon = L.divIcon({
                className: `radar-marker-pulse ${colorClass}`,
                iconSize: [size, size],
                iconAnchor: [size/2, size/2]
            });

            const marker = L.marker([rad.lat, rad.lng], { icon: radarIcon })
                .bindTooltip(`<strong>${rad.id}</strong>: ${rad.multas_anuais.toLocaleString('pt-BR')} multas/ano`, {
                    direction: "top",
                    className: "dark-tooltip"
                });

            marker.on("click", () => {
                showRadarDetails(rad);
            });

            marker.addTo(map);
            radarMarkers.push(marker);
        });
    }

    // 2. Render Acidentes
    if (activeLayers.acidentes) {
        ACIDENTES.forEach(ac => {
            if (filterCidade !== "all" && ac.cidade !== filterCidade) return;
            if (filterAve !== "all" && ac.avenida !== filterAve) return;

            let markerHtml = "";
            let className = "";
            let size = [10, 10];

            if (ac.severidade === "Fatal") {
                className = "accident-marker-skull";
                markerHtml = `<i class="fa-solid fa-skull"></i>`;
                size = [16, 16];
            } else if (ac.severidade === "Com Vítima") {
                className = "accident-marker-victim";
                size = [10, 10];
            } else {
                className = "accident-marker-material";
                size = [8, 8];
            }

            const accidentIcon = L.divIcon({
                className: className,
                html: markerHtml,
                iconSize: size,
                iconAnchor: [size[0]/2, size[1]/2]
            });

            const popupText = `
                <div style="font-family: var(--font-family); color: #fff; padding: 4px;">
                    <strong style="color: var(--color-red); font-size:0.85rem;"><i class="fa-solid fa-car-burst"></i> Sinistro ${ac.severidade}</strong><br>
                    <span style="font-size:0.75rem; color:#94a3b8;"><strong>Local:</strong> ${ac.avenida}</span><br>
                    <span style="font-size:0.75rem; color:#94a3b8;"><strong>Tipo:</strong> ${ac.tipo}</span><br>
                    <span style="font-size:0.72rem; color:#64748b;"><strong>Data:</strong> ${ac.data}</span>
                </div>
            `;

            const marker = L.marker([ac.lat, ac.lng], { icon: accidentIcon })
                .bindPopup(popupText);

            marker.addTo(map);
            accidentMarkers.push(marker);
        });
    }

    // 3. Render Heatmap (Zonas de Risco de Acidentes Reais/Simuladas)
    if (isHeatmapActive) {
        const riskPoints = [
            // Fortaleza
            { lat: -3.7360, lng: -38.5840, radius: 180, label: "Área Crítica: Terminal Antônio Bezerra", cidade: "Fortaleza" },
            { lat: -3.7385, lng: -38.5725, radius: 150, label: "Área Crítica: Travessia UFC Pici", cidade: "Fortaleza" },
            { lat: -3.8190, lng: -38.5020, radius: 220, label: "Área Crítica: Curva da Messejana BR-116", cidade: "Fortaleza" },
            { lat: -3.7845, lng: -38.4835, radius: 160, label: "Área Crítica: Cruzamento Oliveira Paiva", cidade: "Fortaleza" },
            { lat: -3.7995, lng: -38.5910, radius: 180, label: "Área Crítica: Entorno Terminal Siqueira", cidade: "Fortaleza" },
            { lat: -3.7345, lng: -38.5950, radius: 200, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Fortaleza" },
            { lat: -3.7780, lng: -38.4815, radius: 180, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Fortaleza" },
            { lat: -3.8210, lng: -38.6080, radius: 220, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Fortaleza" },
            
            // Juazeiro do Norte
            { lat: -7.2355, lng: -39.3245, radius: 180, label: "Área Crítica: Cariri Shopping (Av. Padre Cícero)", cidade: "Juazeiro do Norte" },
            { lat: -7.2285, lng: -39.3210, radius: 180, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Juazeiro do Norte" },
            
            // Sobral
            { lat: -3.6872, lng: -40.3521, radius: 150, label: "Área Crítica: Centro de Sobral (Av. Dom José)", cidade: "Sobral" },
            { lat: -3.6935, lng: -40.3750, radius: 150, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Sobral" },
            
            // Caucaia
            { lat: -3.7315, lng: -38.6520, radius: 180, label: "Área Crítica: Centro de Caucaia (Av. Dom Lino)", cidade: "Caucaia" },
            { lat: -3.7390, lng: -38.6650, radius: 200, label: "Ponto Negro Desprotegido (Sem Radar)", cidade: "Caucaia" },
            
            // Maracanaú
            { lat: -3.8580, lng: -38.6185, radius: 180, label: "Área Crítica: Acesso Ceasa (Av. Mendel Steinbruch)", cidade: "Maracanaú" },
            
            // Rodovias
            { lat: -4.0920, lng: -38.5080, radius: 250, label: "Área Crítica: BR-116 km 40 (Horizonte)", cidade: "Rodovias" }
        ];

        riskPoints.forEach(p => {
            if (filterCidade !== "all" && p.cidade !== filterCidade) return;
            if (filterAve !== "all" && !p.label.includes(filterAve) && !p.label.includes("Sem Radar")) return;

            const isProtected = !p.label.includes("Sem Radar");

            const circle = L.circle([p.lat, p.lng], {
                radius: p.radius,
                color: isProtected ? "var(--color-orange)" : "var(--color-red)",
                fillColor: isProtected ? "var(--color-orange)" : "var(--color-red)",
                fillOpacity: 0.18,
                weight: 1.5,
                dashArray: "4, 4"
            }).bindTooltip(`<strong>${p.label}</strong>`, { direction: "top" });

            circle.addTo(map);
            heatmapCircles.push(circle);
        });
    }
}

function toggleLayer(layer) {
    activeLayers[layer] = !activeLayers[layer];
    
    const btn = document.getElementById(`btn-toggle-${layer}`);
    if (activeLayers[layer]) {
        btn.classList.add("active");
    } else {
        btn.classList.remove("active");
    }

    renderMapElements();
}

function toggleHeatmap() {
    isHeatmapActive = !isHeatmapActive;
    
    const btn = document.getElementById("btn-toggle-heatmap");
    if (isHeatmapActive) {
        btn.classList.add("active");
    } else {
        btn.classList.remove("active");
    }

    renderMapElements();
}

function applyFilters() {
    renderMapElements();
    updateCharts();
    calculateGeneralStats();
    updateSimulation();
}

// ==========================================================================
// RADAR DETAIL DISPLAYER
// ==========================================================================

function showRadarDetails(radar) {
    selectedRadar = radar;
    
    document.getElementById("radar-detail-placeholder").classList.add("hidden");
    const content = document.getElementById("radar-detail-content");
    content.classList.remove("hidden");

    document.getElementById("det-id").innerText = radar.id;
    document.getElementById("det-tag").innerText = radar.classificacao;
    
    const tag = document.getElementById("det-tag");
    tag.className = "detail-tag";
    if (radar.classificacao === "Arrecadador") {
        tag.classList.add("tag-arrecadador");
    } else if (radar.classificacao === "Salva-Vidas") {
        tag.classList.add("tag-seguranca");
    } else {
        tag.classList.add("tag-misto");
    }

    document.getElementById("det-local").innerText = radar.localizacao;
    document.getElementById("det-desc").innerText = radar.descricao;
    document.getElementById("det-vel").innerText = `${radar.velocidade_limite} km/h`;
    document.getElementById("det-multas").innerText = radar.multas_anuais.toLocaleString('pt-BR');
    document.getElementById("det-faturamento").innerText = `R$ ${(radar.faturamento_estimado / 1000000).toFixed(1)}M`;
    document.getElementById("det-acidentes").innerText = `${radar.acidentes_3anos} (${radar.obitos_3anos} mortes)`;

    const safetyWeight = radar.acidentes_3anos * 8;
    const revenueWeight = radar.multas_anuais / 1000;
    const totalWeight = safetyWeight + revenueWeight;
    const ratio = totalWeight > 0 ? Math.round((safetyWeight / totalWeight) * 100) : 50;
    
    const fill = document.getElementById("det-diagnosis-fill");
    const revenuePercent = 100 - ratio;
    fill.style.width = `${revenuePercent}%`;

    const verdict = document.getElementById("det-verdict");
    if (revenuePercent > 70) {
        verdict.innerHTML = `Diagnóstico: <strong class="text-orange"><i class="fa-solid fa-wallet"></i> Radar de Receita (Financeiro)</strong>`;
    } else if (revenuePercent < 35) {
        verdict.innerHTML = `Diagnóstico: <strong class="text-green"><i class="fa-solid fa-shield-halved"></i> Protetor Crítico (Salva-Vidas)</strong>`;
    } else {
        verdict.innerHTML = `Diagnóstico: <strong class="text-cyan"><i class="fa-solid fa-scale-balanced"></i> Radar Híbrido (Segurança/Fluxo)</strong>`;
    }
}

// ==========================================================================
// CHARTS & ANALYTICS (CHART.JS)
// ==========================================================================

function initCharts() {
    Chart.defaults.color = "#94a3b8";
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
    Chart.defaults.borderColor = "rgba(255,255,255,0.06)";

    // 1. Scatter Chart: Fines vs Accidents
    const ctxScatter = document.getElementById("scatterChart").getContext("2d");
    
    const scatterData = RADARES.map(rad => ({
        x: rad.multas_anuais,
        y: rad.acidentes_3anos,
        label: rad.id,
        local: rad.localizacao,
        classification: rad.classificacao
    }));

    scatterChart = new Chart(ctxScatter, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Fotossensores Ceará',
                data: scatterData,
                backgroundColor: scatterData.map(d => {
                    if (d.classification === "Arrecadador") return 'rgba(255, 123, 0, 0.85)';
                    if (d.classification === "Salva-Vidas") return 'rgba(0, 230, 118, 0.85)';
                    return 'rgba(0, 240, 255, 0.85)';
                }),
                borderColor: scatterData.map(d => {
                    if (d.classification === "Arrecadador") return 'var(--color-orange)';
                    if (d.classification === "Salva-Vidas") return 'var(--color-green)';
                    return 'var(--color-cyan)';
                }),
                borderWidth: 1.5,
                pointRadius: 7,
                pointHoverRadius: 9,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 18, 28, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#94a3b8',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 10,
                    callbacks: {
                        label: function(context) {
                            const point = context.raw;
                            return [
                                `Radar: ${point.label} (${point.classification})`,
                                `Local: ${point.local}`,
                                `Multas/Ano: ${point.x.toLocaleString('pt-BR')}`,
                                `Acidentes (3a): ${point.y} ocorrências`
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Volume de Multas Anuais (Arrecadação)',
                        color: '#94a3b8',
                        font: { size: 11, weight: 'bold' }
                    },
                    min: 0,
                    max: 60000,
                    ticks: {
                        callback: value => `${value/1000}k`
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Acidentes no Entorno (3 Anos)',
                        color: '#94a3b8',
                        font: { size: 11, weight: 'bold' }
                    },
                    min: 0,
                    max: 40
                }
            }
        }
    });

    // 2. Bar Chart: Top Radars vs Accidents
    const ctxBar = document.getElementById("topRadarsChart").getContext("2d");
    
    const topRadares = [...RADARES]
        .sort((a, b) => b.multas_anuais - a.multas_anuais)
        .slice(0, 7);

    topRadarsChart = new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: topRadares.map(r => r.id),
            datasets: [
                {
                    label: 'Multas Anuais (x100)',
                    data: topRadares.map(r => Math.round(r.multas_anuais / 100)),
                    backgroundColor: 'rgba(255, 123, 0, 0.65)',
                    borderColor: 'var(--color-orange)',
                    borderWidth: 1.5,
                    borderRadius: 4,
                    order: 1
                },
                {
                    label: 'Acidentes no Local',
                    data: topRadares.map(r => r.acidentes_3anos),
                    type: 'line',
                    borderColor: 'var(--color-red)',
                    backgroundColor: 'rgba(255, 56, 56, 0.2)',
                    borderWidth: 2.5,
                    pointBackgroundColor: '#fff',
                    tension: 0.2,
                    order: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { boxWidth: 12, font: { size: 10 } }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 18, 28, 0.95)',
                    callbacks: {
                        title: function(context) {
                            const idx = context[0].dataIndex;
                            return `${topRadares[idx].id} - ${topRadares[idx].avenida}`;
                        },
                        label: function(context) {
                            const idx = context.dataIndex;
                            if (context.datasetIndex === 0) {
                                return `Multas Anuais: ${topRadares[idx].multas_anuais.toLocaleString('pt-BR')}`;
                            } else {
                                return `Acidentes (3 anos): ${topRadares[idx].acidentes_3anos}`;
                            }
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        font: { size: 9 }
                    }
                },
                x: {
                    ticks: {
                        font: { size: 9 }
                    }
                }
            }
        }
    });

    // 3. Donut Chart: Accident Severity
    const ctxDonut = document.getElementById("accidentSeverityChart").getContext("2d");
    const fatalCount = ACIDENTES.filter(a => a.severidade === "Fatal").length;
    const injuryCount = ACIDENTES.filter(a => a.severidade === "Com Vítima").length;
    const materialCount = ACIDENTES.filter(a => a.severidade === "Danos Materiais").length;
    const totalAcc = ACIDENTES.length;

    document.getElementById("txt-fatal-p").innerText = `${((fatalCount/totalAcc)*100).toFixed(1)}% (${fatalCount})`;
    document.getElementById("txt-vitima-p").innerText = `${((injuryCount/totalAcc)*100).toFixed(1)}% (${injuryCount})`;
    document.getElementById("txt-material-p").innerText = `${((materialCount/totalAcc)*100).toFixed(1)}% (${materialCount})`;

    severityChart = new Chart(ctxDonut, {
        type: 'doughnut',
        data: {
            labels: ['Óbito', 'Com Vítima', 'Danos Materiais'],
            datasets: [{
                data: [fatalCount, injuryCount, materialCount],
                backgroundColor: [
                    'rgba(168, 0, 0, 0.85)',   // fatal (darkred)
                    'rgba(255, 123, 0, 0.85)', // com vitima (orange)
                    'rgba(255, 196, 0, 0.85)'  // danos materiais (gold)
                ],
                borderColor: [
                    '#a80000',
                    '#ff7b00',
                    '#ffc400'
                ],
                borderWidth: 1.5,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 18, 28, 0.95)',
                }
            },
            cutout: '70%'
        }
    });
}

function updateCharts() {
    const filterCidade = document.getElementById("filter-cidade").value;
    const filterAve = document.getElementById("filter-avenida").value;
    const filterClass = document.getElementById("filter-classificacao").value;

    // 1. Filtrar dados dos Radares
    const filteredRadares = RADARES.filter(rad => {
        if (filterCidade !== "all" && rad.cidade !== filterCidade) return false;
        if (filterAve !== "all" && rad.avenida !== filterAve) return false;
        if (filterClass !== "all" && rad.classificacao !== filterClass) return false;
        return true;
    });

    // Atualizar Scatter Chart
    const newScatterData = filteredRadares.map(rad => ({
        x: rad.multas_anuais,
        y: rad.acidentes_3anos,
        label: rad.id,
        local: rad.localizacao,
        classification: rad.classificacao
    }));

    scatterChart.data.datasets[0].data = newScatterData;
    scatterChart.data.datasets[0].backgroundColor = newScatterData.map(d => {
        if (d.classification === "Arrecadador") return 'rgba(255, 123, 0, 0.85)';
        if (d.classification === "Salva-Vidas") return 'rgba(0, 230, 118, 0.85)';
        return 'rgba(0, 240, 255, 0.85)';
    }),
    scatterChart.data.datasets[0].borderColor = newScatterData.map(d => {
        if (d.classification === "Arrecadador") return 'var(--color-orange)';
        if (d.classification === "Salva-Vidas") return 'var(--color-green)';
        return 'var(--color-cyan)';
    }),
    scatterChart.update();

    // Atualizar Bar Chart (Top 7)
    const newTopRadares = [...filteredRadares]
        .sort((a, b) => b.multas_anuais - a.multas_anuais)
        .slice(0, 7);

    topRadarsChart.data.labels = newTopRadares.map(r => r.id);
    topRadarsChart.data.datasets[0].data = newTopRadares.map(r => Math.round(r.multas_anuais / 100));
    topRadarsChart.data.datasets[1].data = newTopRadares.map(r => r.acidentes_3anos);
    topRadarsChart.update();

    // 2. Filtrar dados de acidentes para o Donut Chart
    const filteredAcidentes = ACIDENTES.filter(ac => {
        if (filterCidade !== "all" && ac.cidade !== filterCidade) return false;
        if (filterAve !== "all" && ac.avenida !== filterAve) return false;
        return true;
    });

    const fatalCount = filteredAcidentes.filter(a => a.severidade === "Fatal").length;
    const injuryCount = filteredAcidentes.filter(a => a.severidade === "Com Vítima").length;
    const materialCount = filteredAcidentes.filter(a => a.severidade === "Danos Materiais").length;
    const totalAcc = filteredAcidentes.length || 1; // evitar divisão por zero

    document.getElementById("txt-fatal-p").innerText = `${((fatalCount/totalAcc)*100).toFixed(1)}% (${fatalCount})`;
    document.getElementById("txt-vitima-p").innerText = `${((injuryCount/totalAcc)*100).toFixed(1)}% (${injuryCount})`;
    document.getElementById("txt-material-p").innerText = `${((materialCount/totalAcc)*100).toFixed(1)}% (${materialCount})`;

    severityChart.data.datasets[0].data = [fatalCount, injuryCount, materialCount];
    severityChart.update();
}

// ==========================================================================
// DYNAMIC TRAFFIC POLICY SIMULATOR
// ==========================================================================

function setStrategy(strategy) {
    simStrategy = strategy;
    
    document.getElementById("strat-seguranca").classList.remove("active");
    document.getElementById("strat-arrecadacao").classList.remove("active");
    
    if (strategy === "seguranca") {
        document.getElementById("strat-seguranca").classList.add("active");
    } else {
        document.getElementById("strat-arrecadacao").classList.add("active");
    }

    updateSimulation();
}

function updateSimulation() {
    simSpeedLimit = parseInt(document.getElementById("sim-speed-limit").value);
    simTolerance = parseInt(document.getElementById("sim-tolerance").value);
    
    document.getElementById("val-sim-speed").innerText = `${simSpeedLimit} km/h`;
    document.getElementById("val-sim-tolerance").innerText = `+${simTolerance} km/h`;

    // Dynamic scale base calculations based on filtered subset
    const filterCidade = document.getElementById("filter-cidade").value;
    const filterAve = document.getElementById("filter-avenida").value;
    const filterClass = document.getElementById("filter-classificacao").value;

    const filteredRadares = RADARES.filter(rad => {
        if (filterCidade !== "all" && rad.cidade !== filterCidade) return false;
        if (filterAve !== "all" && rad.avenida !== filterAve) return false;
        if (filterClass !== "all" && rad.classificacao !== filterClass) return false;
        return true;
    });

    const filteredAcidentes = ACIDENTES.filter(ac => {
        if (filterCidade !== "all" && ac.cidade !== filterCidade) return false;
        if (filterAve !== "all" && ac.avenida !== filterAve) return false;
        return true;
    });

    // Set scale-independent bases
    const baseMultas = filteredRadares.reduce((acc, rad) => acc + rad.multas_anuais, 0) || 1000;
    const baseFaturamento = filteredRadares.reduce((acc, rad) => acc + rad.faturamento_estimado, 0) || 200000;
    const baseMortes = filteredAcidentes.filter(ac => ac.severidade === "Fatal").length || 1;
    const baseAprovacao = 65;

    let faturamentoProjetado = baseFaturamento;
    let mortesProjetadas = baseMortes;
    let aprovacaoProjetada = baseAprovacao;

    // --- FATURAMENTO (MULTAS) ---
    if (simSpeedLimit === 40) {
        faturamentoProjetado *= 1.45;
    } else if (simSpeedLimit === 60) {
        faturamentoProjetado *= 0.70;
    }

    const deltaTolerance = 7 - simTolerance;
    if (deltaTolerance > 0) {
        faturamentoProjetado *= (1 + (deltaTolerance * 0.16));
    } else {
        faturamentoProjetado *= (1 + (deltaTolerance * 0.08));
    }

    if (simStrategy === "arrecadacao") {
        faturamentoProjetado *= 1.55;
    } else {
        faturamentoProjetado *= 0.75;
    }

    // --- ÓBITOS ---
    if (simSpeedLimit === 40) {
        mortesProjetadas *= 0.55;
    } else if (simSpeedLimit === 60) {
        mortesProjetadas *= 1.40;
    }

    if (simTolerance <= 4) {
        mortesProjetadas *= 0.92;
    } else if (simTolerance >= 9) {
        mortesProjetadas *= 1.05;
    }

    if (simStrategy === "seguranca") {
        mortesProjetadas *= 0.65;
    } else {
        mortesProjetadas *= 1.05;
    }

    // --- APROVAÇÃO ---
    if (simTolerance <= 4) {
        aprovacaoProjetada -= 25;
    } else if (simTolerance >= 9) {
        aprovacaoProjetada += 5;
    }

    if (simSpeedLimit === 40) {
        aprovacaoProjetada -= 15;
    } else if (simSpeedLimit === 60) {
        aprovacaoProjetada += 10;
    }

    if (simStrategy === "arrecadacao") {
        aprovacaoProjetada -= 30;
    } else {
        aprovacaoProjetada += 15;
    }

    aprovacaoProjetada = Math.max(5, Math.min(95, Math.round(aprovacaoProjetada)));
    mortesProjetadas = Math.max(1, Math.round(mortesProjetadas));

    // Update Simulator Outputs HTML
    document.getElementById("out-sim-revenue").innerText = `R$ ${(faturamentoProjetado / 1000000).toFixed(1)} M`;
    const deltaRevPercent = Math.round(((faturamentoProjetado - baseFaturamento) / baseFaturamento) * 100);
    const deltaRevEl = document.getElementById("delta-revenue");
    if (deltaRevPercent > 0) {
        deltaRevEl.innerText = `+${deltaRevPercent}% vs. Base`;
        deltaRevEl.className = "sim-box-delta delta-negative";
    } else if (deltaRevPercent < 0) {
        deltaRevEl.innerText = `${deltaRevPercent}% vs. Base`;
        deltaRevEl.className = "sim-box-delta delta-positive";
    } else {
        deltaRevEl.innerText = "Estável";
        deltaRevEl.className = "sim-box-delta delta-neutral";
    }

    document.getElementById("out-sim-fatalities").innerText = mortesProjetadas;
    const deltaFatPercent = Math.round(((mortesProjetadas - baseMortes) / baseMortes) * 100);
    const deltaFatEl = document.getElementById("delta-fatalities");
    if (deltaFatPercent > 0) {
        deltaFatEl.innerText = `+${deltaFatPercent}% óbitos`;
        deltaFatEl.className = "sim-box-delta delta-negative";
    } else if (deltaFatPercent < 0) {
        deltaFatEl.innerText = `${deltaFatPercent}% óbitos`;
        deltaFatEl.className = "sim-box-delta delta-positive";
    } else {
        deltaFatEl.innerText = "Estável";
        deltaFatEl.className = "sim-box-delta delta-neutral";
    }

    document.getElementById("out-sim-approval").innerText = `${aprovacaoProjetada}%`;
    const deltaAppEl = document.getElementById("delta-approval");
    if (aprovacaoProjetada >= 70) {
        deltaAppEl.innerText = "Apoio Popular Alto";
        deltaAppEl.className = "sim-box-delta delta-positive";
    } else if (aprovacaoProjetada <= 40) {
        deltaAppEl.innerText = "Crise Política / Rejeição";
        deltaAppEl.className = "sim-box-delta delta-negative";
    } else {
        deltaAppEl.innerText = "Apoio Popular Estável";
        deltaAppEl.className = "sim-box-delta delta-neutral";
    }

    const outVerdict = document.getElementById("out-sim-verdict");
    const outDesc = document.getElementById("out-sim-desc");
    
    if (simStrategy === "arrecadacao" && simTolerance <= 5 && simSpeedLimit <= 50) {
        outVerdict.innerText = "Indústria da Multa";
        outVerdict.className = "sim-box-val text-orange";
        outDesc.innerText = "Foco financeiro agressivo. Alta arrecadação e altíssima rejeição pública devido a armadilhas de velocidade.";
    } else if (simStrategy === "seguranca" && simSpeedLimit === 40) {
        outVerdict.innerText = "Prevenção Severa";
        outVerdict.className = "sim-box-val text-green";
        outDesc.innerText = "Salva muitas vidas, porém o tráfego fica excessivamente lento, gerando reclamações moderadas da população.";
    } else if (simStrategy === "seguranca" && simSpeedLimit === 50 && simTolerance >= 6) {
        outVerdict.innerText = "Segurança Equilibrada";
        outVerdict.className = "sim-box-val text-cyan";
        outDesc.innerText = "A política ideal. Reduz consideravelmente as mortes, arrecada apenas o necessário e mantém excelente apoio público.";
    } else if (simSpeedLimit === 60 && simStrategy === "arrecadacao") {
        outVerdict.innerText = "Omissão Perigosa";
        outVerdict.className = "sim-box-val text-red";
        outDesc.innerText = "Velocidades altas aumentam as mortes na rodovia, enquanto os radares servem apenas para arrecadar em retas rápidas.";
    } else {
        outVerdict.innerText = "Equilibrada (Atual)";
        outVerdict.className = "sim-box-val text-cyan";
        outDesc.innerText = "A política padrão combina elementos de segurança com arrecadação estável para a AMC.";
    }
}
