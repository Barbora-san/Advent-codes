{$mode objfpc}{$H+} //přepnutí do object pascalu
program solution;

uses
    CLasses, SysUtils, fgl; //moje importy. fgl by mělo být pro generickou mapu

type
    //Definuju Mapu: Klíč = číslo (Int64), Hodnota = počet výskytů (Integer)
    TFrequencyMap = specialize TFPGMap<Int64, Integer>;
    TNumberRecord = record
        Num: Int64;
        Count: Integer;
    end;
    TRecordArray = array of TNumberRecord;

    // 'var Arr' znamená, že procedura přímo upraví (seřadí) původní pole, které jí pošleme
    procedure SortRecords(var Arr: TRecordArray; Descending: Boolean);
    var
        I, J: Integer;
        Temp: TNumberRecord;
        ShouldSwap: Boolean;
    begin
        for I := 0 to High(Arr) - 1 do
        for J := I + 1 to High(Arr) do
        begin
            // Rozhodneme, zda řadíme sestupně (nejčastější) nebo vzestupně (nejméně časté)
            if Descending then
            ShouldSwap := Arr[I].Count < Arr[J].Count
            else
            ShouldSwap := Arr[I].Count > Arr[J].Count;

            if ShouldSwap then
            begin
                Temp := Arr[I];
                Arr[I] := Arr[J];
                Arr[J] := Temp;
            end;
        end;
    end;
var
    Lines: TStringList;
    Frequency: TFrequencyMap;
    Records: TRecordArray;
    I, Idx, TargetCount: Integer;
    Val, Product: Int64;
    LineText, OutputNumbers: String;

    begin
        Lines := TStringList.Create;
        Frequency := TFrequencyMap.Create;
        try
        Lines.LoadFromFile('./input.txt');

        for I := 0 to Lines.Count - 1 do
        begin
            LineText := Trim(Lines[I]);
            if LineText = '' then Continue;

            Val := StrToInt64(LineText);
            Idx := Frequency.IndexOf(Val);
            if Idx >= 0 then
            Frequency.Data[Idx] := Frequency.Data[Idx] + 1
            else
            Frequency.Add(Val, 1);
        end;

        SetLength(Records, Frequency.Count);
        for I := 0 to Frequency.Count - 1 do
        begin
            Records[I].Num := Frequency.Keys[I];
            Records[I].Count := Frequency.Data[I];
        end;

        // Zavoláme naši novou proceduru (True = od nejčastějších, False = od nejméně častých)
        SortRecords(Records, True);

        Write('Pocet nejcastejsich prvku: ');
        ReadLn(TargetCount);

        Product := 1;
        OutputNumbers := '';

        for I := 0 to TargetCount - 1 do
        begin
            if I > High(Records) then Break;
            if OutputNumbers <> '' then OutputNumbers := OutputNumbers + ', ';
            OutputNumbers := OutputNumbers + IntToStr(Records[I].Num);
            Product := Product * Records[I].Num;
        end;

        WriteLn('Cisla: ', OutputNumbers);
        WriteLn('Soucin: ', Product);

        finally
        Frequency.Free;
        Lines.Free;
        end;
    end.