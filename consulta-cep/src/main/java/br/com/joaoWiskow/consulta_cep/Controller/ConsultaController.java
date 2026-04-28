package br.com.joaoWiskow.consulta_cep.Controller;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import br.com.joaoWiskow.consulta_cep.Domain.CepDomain;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@Tag(name = "CEPS",description = "Localizador de Cep via - https://viacep.com.br/ws/%s/json")
@RestController
@RequestMapping("/api/v1")
public class ConsultaController {
    @Operation(summary="Requisição do Cep" ,description="Faz a requisição no site do viacep ao receber um cep e retorna as informações relacionadas ao número")
    @GetMapping("/{cep}")
    public CepDomain consultaCep(@PathVariable ("cep") String cep){
        RestTemplate restTemplate=new RestTemplate();
        ResponseEntity<CepDomain> resp=restTemplate.getForEntity(String.format("https://viacep.com.br/ws/%s/json",cep),CepDomain.class);
        return resp.getBody();
    }
}