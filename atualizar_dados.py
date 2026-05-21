import csv
import json
import os

def load_csv_as_list(filepath, float_cols, int_cols):
    data = []
    if not os.path.exists(filepath):
        print(f"Erro: Arquivo {filepath} não encontrado.")
        return None
    with open(filepath, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            if not row.get('id'):
                continue
            # format column types
            formatted_row = {}
            for k, v in row.items():
                if k in float_cols:
                    try:
                        formatted_row[k] = float(v)
                    except ValueError:
                        formatted_row[k] = 0.0
                elif k in int_cols:
                    try:
                        formatted_row[k] = int(v)
                    except ValueError:
                        formatted_row[k] = 0
                else:
                    formatted_row[k] = v
            data.append(formatted_row)
    return data

def main():
    print("=" * 60)
    print("RadarCE: Sincronizando CSVs com o Banco de Dados do Dashboard...")
    print("=" * 60)
    
    # 1. Carregar radares
    radares_cols_float = ['latitude', 'longitude']
    radares_cols_int = ['velocidade_limite', 'multas_anuais', 'faturamento_estimado_anual_rs', 'acidentes_no_entorno_3anos', 'obitos_no_entorno_3anos']
    radares_data = load_csv_as_list('data/radares_ceara.csv', radares_cols_float, radares_cols_int)
    
    if radares_data is None:
        return
        
    # Mapear chaves para o padrão do JS
    radares_js = []
    for r in radares_data:
        radares_js.append({
            "id": r["id"],
            "cidade": r["cidade"],
            "avenida": r["avenida"],
            "localizacao": r["localizacao"],
            "lat": r["latitude"],
            "lng": r["longitude"],
            "velocidade_limite": r["velocidade_limite"],
            "multas_anuais": r["multas_anuais"],
            "faturamento_estimado": r["faturamento_estimado_anual_rs"],
            "acidentes_3anos": r["acidentes_no_entorno_3anos"],
            "obitos_3anos": r["obitos_no_entorno_3anos"],
            "classificacao": r["classificacao"],
            "descricao": r["descricao"]
        })
        
    # 2. Carregar acidentes
    acidentes_cols_float = ['latitude', 'longitude']
    acidentes_data = load_csv_as_list('data/acidentes_ceara.csv', acidentes_cols_float, [])
    
    if acidentes_data is None:
        return
        
    # Mapear chaves para o padrão do JS
    acidentes_js = []
    for a in acidentes_data:
        acidentes_js.append({
            "id": a["id"],
            "cidade": a["cidade"],
            "avenida": a["avenida"],
            "tipo": a["tipo"],
            "severidade": a["severidade"],
            "lat": a["latitude"],
            "lng": a["longitude"],
            "data": a["data"]
        })
        
    print(f"-> {len(radares_js)} Radares lidos do CSV.")
    print(f"-> {len(acidentes_js)} Acidentes lidos do CSV.")
    
    # 3. Ler app.js atual
    app_js_path = 'js/app.js'
    if not os.path.exists(app_js_path):
        print(f"Erro: Arquivo {app_js_path} não encontrado.")
        return
        
    with open(app_js_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Localizar a seção de inicialização
    split_marker = '// ==========================================================================\n// APPLICATION INITIALIZATION & CONFIGURATION'
    if split_marker not in content:
        split_marker = '// ==========================================================================\r\n// APPLICATION INITIALIZATION & CONFIGURATION'
        
    if split_marker not in content:
        print("Erro: Marcadores de inicialização do app.js não encontrados!")
        return
        
    parts = content.split(split_marker)
    
    # Montar novo cabeçalho com os dados atualizados
    radares_json = json.dumps(radares_js, indent=4, ensure_ascii=False)
    acidentes_json = json.dumps(acidentes_js, indent=4, ensure_ascii=False)
    
    new_header = f"""// ==========================================================================
// DATASETS: RADARES & ACIDENTES (DADOS DO CEARÁ)
// ==========================================================================

let RADARES = {radares_json};

let ACIDENTES = {acidentes_json};

"""
    # Juntar e gravar de volta no app.js
    new_content = new_header + split_marker + parts[1]
    
    with open(app_js_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print("-> SUCESSO: O arquivo 'app.js' foi atualizado com os novos dados do CSV!")
    print("=" * 60)

if __name__ == '__main__':
    main()
