import csv
import math

def haversine(lat1, lon1, lat2, lon2):
    """
    Calcula a distância em metros entre dois pontos geográficos
    utilizando a fórmula de Haversine.
    """
    R = 6371000.0 # Raio da Terra em metros
    
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lon2 - lon1)
    
    a = math.sin(delta_phi / 2.0) ** 2 + \
        math.cos(phi1) * math.cos(phi2) * \
        math.sin(delta_lambda / 2.0) ** 2
        
    c = 2.0 * math.atan2(math.sqrt(a), math.sqrt(1.0 - a))
    
    meters = R * c
    return meters

def carregar_radares(caminho_csv):
    radares = []
    with open(caminho_csv, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            radares.append({
                'id': row['id'],
                'cidade': row['cidade'],
                'avenida': row['avenida'],
                'localizacao': row['localizacao'],
                'lat': float(row['latitude']),
                'lng': float(row['longitude']),
                'velocidade': int(row['velocidade_limite']),
                'multas': int(row['multas_anuais']),
                'faturamento': float(row['faturamento_estimado_anual_rs']),
                'classificacao': row['classificacao'],
                'descricao': row['descricao']
            })
    return radares

def carregar_acidentes(caminho_csv):
    acidentes = []
    with open(caminho_csv, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            acidentes.append({
                'id': row['id'],
                'cidade': row['cidade'],
                'avenida': row['avenida'],
                'tipo': row['tipo'],
                'severidade': row['severidade'],
                'lat': float(row['latitude']),
                'lng': float(row['longitude']),
                'data': row['data']
            })
    return acidentes

def calcular_correlacao_pearson(x, y):
    """Calcula o coeficiente de correlação de Pearson entre duas listas."""
    n = len(x)
    if n == 0:
        return 0.0
        
    soma_x = sum(x)
    soma_y = sum(y)
    
    soma_x_quad = sum(val ** 2 for val in x)
    soma_y_quad = sum(val ** 2 for val in y)
    
    soma_xy = sum(x[i] * y[i] for i in range(n))
    
    numerador = (n * soma_xy) - (soma_x * soma_y)
    denominador = math.sqrt(((n * soma_x_quad) - (soma_x ** 2)) * ((n * soma_y_quad) - (soma_y ** 2)))
    
    if denominador == 0:
        return 0.0
        
    return numerador / denominador

def executar_cruzamento():
    print("=" * 75)
    print("  RADARCE: CRUZAMENTO GEOESPACIAL E ANÁLISE DE BIG DATA EM ESCALA ESTADUAL")
    print("=" * 75)
    
    # 1. Carregar as bases estaduais
    radares = carregar_radares('data/organizados/radares_ceara.csv')
    acidentes = carregar_acidentes('data/organizados/acidentes_ceara.csv')
    
    print(f"-> Base de Radares do Ceará: {len(radares)} equipamentos carregados.")
    print(f"-> Base de Acidentes do Ceará: {len(acidentes)} ocorrências carregadas.")
    print("-" * 75)
    
    RAIO_METROS = 100.0
    
    acidentes_no_radar = {r['id']: [] for r in radares}
    acidentes_nao_mapeados = []
    
    # 2. Processar Spatial Join
    for ac in acidentes:
        radar_mais_proximo = None
        menor_distancia = float('inf')
        
        for rad in radares:
            dist = haversine(ac['lat'], ac['lng'], rad['lat'], rad['lng'])
            if dist < menor_distancia:
                menor_distancia = dist
                radar_mais_proximo = rad
                
        if menor_distancia <= RAIO_METROS:
            acidentes_no_radar[radar_mais_proximo['id']].append({
                'acidente_id': ac['id'],
                'distancia': menor_distancia,
                'severidade': ac['severidade'],
                'tipo': ac['tipo']
            })
        else:
            acidentes_nao_mapeados.append(ac)
            
    # 3. Diagnóstico Espacial
    print(f"Junção Espacial Concluída (Limite: {RAIO_METROS} metros):")
    print(f"  - Acidentes em zonas de fotossensores: {sum(len(v) for v in acidentes_no_radar.values())}")
    print(f"  - Acidentes fora de zonas vigiadas (Pontos Negros de Risco): {len(acidentes_nao_mapeados)}")
    print("-" * 75)
    
    # 4. Criar relatório cruzado e exportar
    relatorio_cruzado = []
    lista_multas = []
    lista_acidentes = []
    
    with open('data/organizados/radares_ceara_cruzados.csv', mode='w', encoding='utf-8', newline='') as f_out:
        writer = csv.writer(f_out)
        writer.writerow([
            'id', 'cidade', 'avenida', 'localizacao', 'classificacao', 
            'multas_anuais', 'faturamento_estimado_rs', 
            'acidentes_calculados_100m', 'obitos_calculados_100m'
        ])
        
        for rad in radares:
            ac_entorno = acidentes_no_radar[rad['id']]
            total_ac = len(ac_entorno)
            total_obitos = sum(1 for a in ac_entorno if a['severidade'] == 'Fatal')
            
            writer.writerow([
                rad['id'], rad['cidade'], rad['avenida'], rad['localizacao'], rad['classificacao'],
                rad['multas'], rad['faturamento'], total_ac, total_obitos
            ])
            
            lista_multas.append(rad['multas'])
            lista_acidentes.append(total_ac)
            
            relatorio_cruzado.append({
                'id': rad['id'],
                'cidade': rad['cidade'],
                'avenida': rad['avenida'],
                'multas': rad['multas'],
                'acidentes': total_ac,
                'obitos': total_obitos,
                'classificacao': rad['classificacao']
            })
            
    print("-> Relatório estadual salvo com sucesso: 'data/organizados/radares_ceara_cruzados.csv'")
    print("-" * 75)
    
    # 5. Análise de Correlação e Investigação da "Indústria da Multa"
    coeficiente_corr = calcular_correlacao_pearson(lista_multas, lista_acidentes)
    print("ANÁLISE DE CORRELAÇÃO LINEAR DE PEARSON (Multas vs. Acidentes no Ceará):")
    print(f"  Coeficiente R = {coeficiente_corr:.4f}")
    
    if coeficiente_corr > 0.6:
        print("  Parecer: Forte correlação linear positiva.")
        print("  Radares estão arrecadando proporcionalmente à periculosidade real dos pontos.")
    elif coeficiente_corr < 0.2:
        print("  Parecer: Correlação linear insignificante.")
        print("  Indica divergência severa: alto faturamento em locais de baixo índice de sinistros.")
        print("  O resultado oferece suporte matemático à acusação de 'Indústria da Multa'.")
    else:
        print("  Parecer: Correlação linear moderada.")
        print("  Evidencia política de trânsito híbrida: mistura de radares prioritariamente de segurança")
        print("  com radares de posicionamento com perfil arrecadatório.")
    print("-" * 75)
    
    # 5b. Correlação por Corredor Viário (Radares por Via vs. Acidentes por Via)
    vias_radares = {}
    for rad in radares:
        key = (rad['cidade'], rad['avenida'])
        vias_radares[key] = vias_radares.get(key, 0) + 1
        
    vias_acidentes = {}
    for ac in acidentes:
        key = (ac['cidade'], ac['avenida'])
        vias_acidentes[key] = vias_acidentes.get(key, 0) + 1
        
    all_vias = set(vias_radares.keys()).union(set(vias_acidentes.keys()))
    
    lista_radares_via = []
    lista_acidentes_via = []
    for key in sorted(all_vias):
        lista_radares_via.append(vias_radares.get(key, 0))
        lista_acidentes_via.append(vias_acidentes.get(key, 0))
        
    coeficiente_corr_vias = calcular_correlacao_pearson(lista_radares_via, lista_acidentes_via)
    print("ANÁLISE DE CORRELAÇÃO LINEAR DE PEARSON POR VIA (Qtd. Radares vs. Qtd. Acidentes por Via):")
    print(f"  Coeficiente R_via = {coeficiente_corr_vias:.4f}")
    print("-" * 75)

    # 6. Exibir Campeões de Multas vs. Acidentes
    print("TOP 5 RADARES DO CEARÁ COM MAIS AUTUAÇÕES:")
    relatorio_cruzado.sort(key=lambda x: x['multas'], reverse=True)
    for i, item in enumerate(relatorio_cruzado[:5], 1):
        print(f"  {i}. {item['id']} ({item['cidade']} - {item['avenida']}): {item['multas']:,} multas/ano | Acidentes: {item['acidentes']} | Perfil: {item['classificacao']}")
        
    print("\nTOP 5 RADARES LOCALIZADOS NOS PONTOS DE MAIOR PERIGO (SALVA-VIDAS):")
    relatorio_cruzado.sort(key=lambda x: x['acidentes'], reverse=True)
    for i, item in enumerate(relatorio_cruzado[:5], 1):
        print(f"  {i}. {item['id']} ({item['cidade']} - {item['avenida']}): {item['multas']:,} multas/ano | Acidentes: {item['acidentes']} | Perfil: {item['classificacao']}")
    print("=" * 75)

if __name__ == '__main__':
    executar_cruzamento()
